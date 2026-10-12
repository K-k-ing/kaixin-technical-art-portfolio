// A single, user-armed audio graph. Suspending the context preserves the loop's
// sample position; toggling sound or visiting a station never stacks music.
export function createSpaceAudio({
  url = new URL('./assets/between-little-worlds.wav', import.meta.url).href,
  Context = globalThis.AudioContext || globalThis.webkitAudioContext,
  fetchAudio = globalThis.fetch?.bind(globalThis),
  document: doc = globalThis.document,
  lifecycle = globalThis.window,
  onState = () => {},
} = {}) {
  let context = null, master = null, music = null, effects = null;
  let buffer = null, source = null, loading = null, queue = Promise.resolve();
  let enabled = false, hidden = !!doc?.hidden, volume = .4, disposed = false;
  let error = '', sourceStarts = 0, busy = false, enableRevision = 0, transitionRevision = 0;
  let backgroundPauses = 0, backgroundReturns = 0;
  let blurred = false;
  // Periodic guards absorb decodeAudioData resampler edge transients. Only the
  // middle 64 seconds are heard, including on the very first play.
  const loopStart = 2, loopEnd = 66;
  const voices = new Set();
  const snapshot = () => ({
    enabled, volume, loading: busy, hidden, error,
    playing: !!(enabled && !hidden && source && context?.state === 'running'),
    contextState: context?.state || 'uninitialized',
    sourceStarts, backgroundPauses, backgroundReturns, duration: buffer ? loopEnd - loopStart : 0,
  });
  const emit = () => { if (!disposed) onState(snapshot()); };
  function ramp(param, target, seconds = .075) {
    const now = context.currentTime;
    param.cancelScheduledValues(now);
    param.setValueAtTime(param.value, now);
    param.linearRampToValueAtTime(target, now + seconds);
  }
  function clearVoices() {
    for (const voice of voices) {
      try { voice.osc.stop(); } catch {}
      voice.osc.disconnect(); voice.gain.disconnect();
    }
    voices.clear();
  }
  function ensureSource() {
    if (source || !buffer || disposed) return;
    source = context.createBufferSource();
    source.buffer = buffer; source.loop = true;
    source.loopStart = loopStart; source.loopEnd = loopEnd;
    source.connect(music); source.start(0, loopStart); sourceStarts++;
  }
  // Re-evaluate intent inside each queued operation. Late resume/decode results
  // cannot undo a newer mute, background event, or disposal.
  function reconcile() {
    let operationRevision = transitionRevision;
    queue = queue.catch(() => {}).then(async () => {
      if (!context || disposed) return;
      operationRevision = transitionRevision;
      if (enabled && !hidden) {
        const wasSuspended = context.state === 'suspended';
        await context.resume();
        if (disposed) return;
        if (wasSuspended && backgroundPauses) backgroundReturns++;
        if (enabled && !hidden) {
          ensureSource(); ramp(master.gain, 1); ramp(music.gain, volume, .15);
        } else await context.suspend();
      } else {
        master.gain.cancelScheduledValues(context.currentTime);
        master.gain.setValueAtTime(0, context.currentTime);
        clearVoices();
        const wasRunning = context.state === 'running';
        await context.suspend();
        if (hidden && wasRunning && context.state === 'suspended') backgroundPauses++;
      }
      emit();
    }).catch(() => {
      if (disposed || operationRevision !== transitionRevision) return;
      enabled = false; error = '播放被浏览器暂停了，请再次点按开启。';
      if (master) master.gain.value = 0;
      emit();
    });
    return queue;
  }
  function ensureContext() {
    if (context) return;
    if (!Context) throw new Error('Web Audio unavailable');
    context = new Context();
    master = context.createGain(); master.gain.value = 0;
    music = context.createGain(); music.gain.value = volume;
    effects = context.createGain(); effects.gain.value = .7;
    music.connect(master); effects.connect(master); master.connect(context.destination);
    context.onstatechange = emit;
  }
  function load() {
    if (buffer) return Promise.resolve(buffer);
    if (loading) return loading;
    busy = true; emit();
    loading = (async () => {
      const response = await fetchAudio(url);
      if (!response.ok) throw new Error('Music load failed');
      const bytes = await response.arrayBuffer();
      if (disposed) return null;
      const decoded = await context.decodeAudioData(bytes);
      if (disposed) return null;
      if (!(decoded.duration > loopEnd)) throw new Error('Incomplete guarded music');
      buffer = decoded; return buffer;
    })().finally(() => { busy = false; loading = null; emit(); });
    return loading;
  }
  async function setEnabled(value) {
    if (disposed) return snapshot();
    const requestRevision = ++enableRevision; transitionRevision++;
    enabled = !!value; error = ''; emit();
    if (!enabled) {
      // Mute synchronously, even if an earlier browser resume is still pending.
      if (master) {
        master.gain.cancelScheduledValues(context.currentTime);
        master.gain.setValueAtTime(0, context.currentTime); clearVoices();
      }
      await reconcile(); return snapshot();
    }
    try {
      ensureContext();
      // Called directly in the user's click stack to satisfy autoplay policy.
      const resume = context.resume().then(() => {
        // Loading can fail before this browser promise settles. A late resume
        // must still respect the newer muted/background intent.
        if (!disposed && (!enabled || hidden)) return reconcile();
      });
      await Promise.all([resume, load()]);
      await reconcile();
    } catch {
      if (!disposed && requestRevision === enableRevision) {
        enabled = false; error = '音乐暂时未能播放。可以再次点按重试。';
        await reconcile(); emit();
      }
    }
    return snapshot();
  }
  function setVolume(value) {
    const number = Number(value);
    if (!Number.isFinite(number) || disposed) return;
    volume = Math.max(0, Math.min(1, number));
    if (music) {
      // A zero/paused-volume edit must already be applied before the context
      // wakes; otherwise an old gain could briefly leak during the fade-in.
      if (volume === 0 || context.state !== 'running') {
        music.gain.cancelScheduledValues(context.currentTime);
        music.gain.setValueAtTime(volume, context.currentTime);
      } else ramp(music.gain, volume, .12);
    }
    emit();
  }
  function setHidden(value) {
    if (disposed) return;
    transitionRevision++;
    hidden = !!value;
    if (hidden && master) {
      master.gain.cancelScheduledValues(context.currentTime);
      master.gain.setValueAtTime(0, context.currentTime); clearVoices();
    }
    emit(); return reconcile();
  }
  function tone(frequency = 440, duration = .15, gain = .025, type = 'sine') {
    if (disposed || !enabled || hidden || context?.state !== 'running' || voices.size >= 8) return;
    const osc = context.createOscillator(), envelope = context.createGain();
    const voice = {osc, gain: envelope}, now = context.currentTime;
    const seconds = Math.max(.03, Math.min(1, Number(duration) || .15));
    osc.type = ['sine', 'triangle'].includes(type) ? type : 'sine';
    osc.frequency.setValueAtTime(Math.max(80, Math.min(1800, Number(frequency) || 440)), now);
    envelope.gain.setValueAtTime(.0001, now);
    envelope.gain.exponentialRampToValueAtTime(Math.max(.0001, Math.min(.06, Number(gain) || .025)), now + .015);
    envelope.gain.exponentialRampToValueAtTime(.0001, now + seconds);
    osc.connect(envelope); envelope.connect(effects); voices.add(voice);
    osc.onended = () => { voices.delete(voice); osc.disconnect(); envelope.disconnect(); };
    osc.start(); osc.stop(now + seconds);
  }
  const visibility = () => setHidden(!!doc.hidden || blurred);
  const pagehide = () => setHidden(true);
  const pageshow = () => setHidden(!!doc?.hidden || blurred);
  const blur = () => { blurred = true; return setHidden(true); };
  const focus = () => { blurred = false; return setHidden(!!doc?.hidden); };
  doc?.addEventListener('visibilitychange', visibility);
  lifecycle?.addEventListener('pagehide', pagehide);
  lifecycle?.addEventListener('pageshow', pageshow);
  lifecycle?.addEventListener('blur', blur);
  lifecycle?.addEventListener('focus', focus);
  async function dispose() {
    if (disposed) return;
    disposed = true; enabled = false;
    doc?.removeEventListener('visibilitychange', visibility);
    lifecycle?.removeEventListener('pagehide', pagehide);
    lifecycle?.removeEventListener('pageshow', pageshow);
    lifecycle?.removeEventListener('blur', blur);
    lifecycle?.removeEventListener('focus', focus);
    clearVoices();
    if (source) { try { source.stop(); } catch {} source.disconnect(); }
    if (context) { context.onstatechange = null; await context.close(); }
    buffer = null;
  }
  emit();
  return {setEnabled, setVolume, setHidden, tone, snapshot, dispose};
}
