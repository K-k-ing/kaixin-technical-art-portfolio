import { PROJECTS } from '../projects-data.js';

/** A self-contained, browser-only material illustration. No MATE runtime is used. */
export function mount(host, { onExit = () => {}, onComplete = () => {}, reducedMotion } = {}) {
  const project = PROJECTS.find((item) => item.id === 'mate');
  const root = document.createElement('section');
  root.className = 'mate-station';
  root.setAttribute('aria-label', 'MATE 材质工作室');
  root.innerHTML = `
    <style>
      .mate-station{--mate-ink:#242447;--mate-cream:#ffedcf;--mate-coral:#f39b9f;--mate-mint:#a6ebe0;position:absolute;inset:0;z-index:4;overflow:auto;color:var(--mate-cream);background:radial-gradient(ellipse at 29% 37%,#414363 0,#2c2d50 40%,#242447 74%);font:15px/1.5 "Trebuchet MS","PingFang SC","Microsoft YaHei",sans-serif;isolation:isolate}
      .mate-station *{box-sizing:border-box}.mate-station button,.mate-station input,.mate-station a{-webkit-tap-highlight-color:transparent}.mate-station button,.mate-station a{font:inherit}.mate-station button{cursor:pointer}.mate-station button:focus-visible,.mate-station a:focus-visible,.mate-station input:focus-visible,.mate-station summary:focus-visible{outline:3px solid var(--mate-mint);outline-offset:5px}.mate-station button:disabled{opacity:.44;cursor:not-allowed}
      .mate-station .mate-station-shell{max-width:1540px;margin:0 auto;padding:27px 42px 22px}.mate-station .mate-station-top{display:flex;justify-content:space-between;align-items:center;gap:16px}.mate-station .mate-station-brand{display:flex;gap:12px;align-items:center;font-size:12px;letter-spacing:.14em}.mate-station .mate-station-mark{display:grid;place-items:center;width:40px;height:40px;border:1px solid #ffedcf3b;border-radius:15px;color:var(--mate-coral);font-size:22px}.mate-station .mate-station-back{border:1px solid #ffedcf45;border-radius:30px;background:#ffedcf06;color:var(--mate-cream);padding:10px 18px;transition:background .2s}.mate-station .mate-station-back:hover{background:#ffedcf16}
      .mate-station .mate-station-layout{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:34px;align-items:start;margin-top:25px}.mate-station .mate-station-eyebrow{color:var(--mate-coral);font-size:11px;font-weight:bold;letter-spacing:.17em;margin:0 0 8px}.mate-station h1{font-size:clamp(28px,3.7vw,52px);line-height:1.19;letter-spacing:-.04em;margin:0;font-weight:800}.mate-station h1 span{color:var(--mate-mint)}.mate-station .mate-station-intro{font-size:14px;color:#ffedcfad;margin:14px 0 0;max-width:490px}.mate-station .mate-station-view{position:relative;margin-top:5px;height:clamp(330px,49vh,510px);min-height:320px}.mate-station canvas{display:block;width:100%;height:100%;touch-action:pan-y}.mate-station .mate-station-canvas-info{position:absolute;top:14px;left:0;right:0;display:flex;justify-content:space-between;align-items:center;gap:12px;pointer-events:none}.mate-station .mate-station-canvas-info span{font-size:10px;letter-spacing:.15em;color:#ffedcf89}.mate-station .mate-station-live{display:flex;align-items:center;gap:7px}.mate-station .mate-station-live:before{content:"";width:6px;height:6px;border-radius:50%;background:var(--mate-mint);box-shadow:0 0 12px #a6ebe055}.mate-station .mate-station-view-note{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);color:#ffedcf95;font-size:11px;white-space:nowrap;background:#24244788;border:1px solid #ffedcf15;border-radius:24px;padding:6px 13px}.mate-station .mate-station-compare{display:grid;grid-template-columns:52px 1fr 52px;gap:17px;align-items:center;max-width:580px;margin:0 auto;font-size:12px;color:#ffedcfab}.mate-station .mate-station-compare span:last-child{text-align:right;color:var(--mate-mint)}.mate-station .mate-station-compare input{width:100%;accent-color:var(--mate-mint)}.mate-station .mate-station-compare-label{text-align:center;font-size:10px;color:#ffedcf70;margin:6px 0 0;letter-spacing:.08em}
      .mate-station .mate-station-panel{background:var(--mate-cream);color:var(--mate-ink);border-radius:30px;padding:26px;box-shadow:0 20px 50px #12142a22;margin-top:8px;position:relative}.mate-station .mate-station-panel:before{content:"";position:absolute;top:17px;right:19px;width:8px;height:8px;border:2px solid #2424472b;border-radius:50%}.mate-station .mate-station-panel h2{font-size:19px;margin:0 0 4px;letter-spacing:-.03em}.mate-station .mate-station-panel-sub{font-size:11px;color:#24244788;margin:0 0 23px}.mate-station .mate-station-label{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:bold;margin:0 0 11px}.mate-station .mate-station-label small{font-size:10px;font-weight:normal;color:#24244780}.mate-station .mate-station-regions{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-bottom:23px}.mate-station .mate-station-region{padding:11px 8px;border:1px solid #24244720;color:var(--mate-ink);background:transparent;border-radius:13px;text-align:center;font-size:12px;font-weight:bold}.mate-station .mate-station-region[aria-pressed="true"]{background:var(--mate-ink);border-color:var(--mate-ink);color:var(--mate-cream)}.mate-station .mate-station-region svg{vertical-align:middle;margin-right:6px;width:22px;height:17px}.mate-station .mate-station-effect{margin:17px 0 20px}.mate-station .mate-station-effect label{display:flex;align-items:center;justify-content:space-between;font-size:13px;font-weight:bold}.mate-station .mate-station-effect label span{display:inline-flex;align-items:center;gap:8px}.mate-station .mate-station-effect output{font-size:12px;border-radius:6px;background:#2424470c;padding:2px 7px;min-width:40px;text-align:center;font-variant-numeric:tabular-nums}.mate-station .mate-station-effect p{font-size:10px;color:#24244788;margin:1px 0 9px}.mate-station .mate-station-effect input{width:100%;accent-color:#d77b81;height:18px;cursor:ew-resize}.mate-station .mate-station-effect[data-effect="dust"] input{accent-color:#778f8b}.mate-station .mate-station-divider{height:1px;background:#24244715;margin:20px 0}.mate-station .mate-station-protect{display:flex;align-items:flex-start;gap:9px;font-size:12px;cursor:pointer}.mate-station .mate-station-protect input{accent-color:#417e79;margin-top:3px;width:15px;height:15px}.mate-station .mate-station-protect strong{display:block;font-size:12px}.mate-station .mate-station-protect small{display:block;font-size:10px;color:#2424478c;margin-top:2px}.mate-station .mate-station-actions{display:flex;gap:8px;margin-top:23px}.mate-station .mate-station-save{flex:1;border:0;background:var(--mate-ink);color:var(--mate-cream);font-size:12px;font-weight:bold;border-radius:12px;padding:12px 9px}.mate-station .mate-station-reset{border:1px solid #24244733;border-radius:12px;padding:10px 12px;color:var(--mate-ink);background:transparent;font-size:12px}.mate-station .mate-station-status{font-size:10px;color:#2424478a;min-height:30px;margin:11px 0 0;line-height:1.5}
      .mate-station .mate-station-footer{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-top:28px;padding-top:15px;border-top:1px solid #ffedcf16;font-size:10px;color:#ffedcf77}.mate-station .mate-station-footer a{font-size:11px;color:var(--mate-mint);text-underline-offset:4px}.mate-station .mate-station-evidence{margin-top:15px;border:1px solid #ffedcf1c;border-radius:15px;padding:12px 15px}.mate-station .mate-station-evidence summary{cursor:pointer;font-size:11px;color:#ffedcfb0}.mate-station .mate-station-evidence p{color:#ffedcf90;font-size:11px;margin:10px 0}.mate-station .mate-station-evidence-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.mate-station .mate-station-evidence figure{margin:0}.mate-station .mate-station-evidence img{width:100%;height:210px;object-fit:contain;display:block;background:#171a2e;border-radius:9px}.mate-station .mate-station-evidence figcaption{font-size:10px;color:#ffedcf99;margin-top:7px}.mate-station .mate-station-fallback{position:absolute;inset:40% 12% auto;text-align:center;font-size:13px;color:var(--mate-coral)}.mate-station [hidden]{display:none!important}
      @media(min-width:1400px){.mate-station .mate-station-shell{padding-top:38px}.mate-station .mate-station-layout{margin-top:42px;gap:58px}.mate-station .mate-station-panel{padding:30px}.mate-station .mate-station-view{height:52vh}}
      @media(max-width:850px){.mate-station .mate-station-shell{padding:20px 23px}.mate-station .mate-station-layout{gap:22px;grid-template-columns:minmax(0,1fr) 300px}.mate-station .mate-station-panel{padding:23px}.mate-station .mate-station-brand{letter-spacing:.08em;font-size:10px}.mate-station .mate-station-view{height:350px}.mate-station .mate-station-canvas-info span{font-size:8px}.mate-station .mate-station-view-note{font-size:9px}.mate-station h1{font-size:34px}.mate-station .mate-station-intro{font-size:12px}}
      @media(max-width:660px){.mate-station .mate-station-shell{padding:18px 20px 24px}.mate-station .mate-station-mark{width:32px;height:32px;border-radius:11px}.mate-station .mate-station-brand{font-size:9px;gap:8px}.mate-station .mate-station-back{font-size:11px;padding:8px 12px}.mate-station .mate-station-layout{grid-template-columns:1fr;gap:20px;margin-top:24px}.mate-station h1{font-size:34px}.mate-station h1 br{display:none}.mate-station .mate-station-intro{font-size:12px;max-width:360px;margin-top:10px}.mate-station .mate-station-view{height:290px;min-height:0;margin-top:10px}.mate-station .mate-station-canvas-info{top:0}.mate-station .mate-station-view-note{bottom:10px}.mate-station .mate-station-panel{margin:0;border-radius:24px;padding:22px}.mate-station .mate-station-panel-sub{margin-bottom:17px}.mate-station .mate-station-regions{margin-bottom:18px}.mate-station .mate-station-effect{margin:14px 0}.mate-station .mate-station-effect input{height:25px}.mate-station .mate-station-footer{margin-top:20px;font-size:9px}.mate-station .mate-station-evidence-grid{grid-template-columns:1fr}.mate-station .mate-station-evidence img{height:auto}.mate-station .mate-station-compare{gap:10px}}
      @media(prefers-reduced-motion:reduce){.mate-station *{transition:none!important}}
    </style>
    <div class="mate-station-shell">
      <header class="mate-station-top"><div class="mate-station-brand"><span class="mate-station-mark" aria-hidden="true">✳</span><span>MATE / MATERIAL STUDIO</span></div><button class="mate-station-back" type="button" data-action="exit">← 返回星系</button></header>
      <div class="mate-station-layout">
        <div class="mate-station-main">
          <p class="mate-station-eyebrow">STATION 02 · 表面实验室</p>
          <h1>给飞船一点<br><span>星际风霜。</span></h1>
          <p class="mate-station-intro">选一块区域，添一些掉漆与星尘。驾驶舱保持干净，让每一次处理都有边界。</p>
          <div class="mate-station-view">
            <div class="mate-station-canvas-info"><span class="mate-station-live">浏览器实时视觉示意</span><span>CRAFT / 001</span></div>
            <canvas aria-label="飞船材质视觉示意：左侧原始，右侧处理。可使用下方对照滑杆与材质控件。" role="img"></canvas>
            <p class="mate-station-fallback" role="status">飞船正在进入工作台…</p>
            <div class="mate-station-view-note">机身已选中 · 驾驶舱始终受保护</div>
          </div>
          <label class="mate-station-compare"><span>原始</span><input data-control="compare" type="range" min="0" max="100" value="68" aria-label="原始与处理效果对照位置" aria-valuetext="处理效果显示 68%"><span>处理</span></label>
          <p class="mate-station-compare-label">滑动查看同一飞船的表面变化</p>
        </div>
        <aside class="mate-station-panel" aria-label="材质参数">
          <h2>表面调色盘</h2><p class="mate-station-panel-sub">选择区域，然后拖动参数，变化即刻可见。</p>
          <div class="mate-station-label">01 / 选择作用区域 <small>独立保存参数</small></div>
          <div class="mate-station-regions" role="group" aria-label="作用区域">
            <button type="button" class="mate-station-region" data-region="body" aria-pressed="true"><svg viewBox="0 0 24 18" fill="none" aria-hidden="true"><path d="M4 13 8 5l10-3 4 4-4 9-9 1Z" stroke="currentColor" stroke-width="1.5"/><path d="m13 4 5 5" stroke="currentColor" stroke-width="1.5"/></svg>机身</button>
            <button type="button" class="mate-station-region" data-region="engines" aria-pressed="false"><svg viewBox="0 0 24 18" fill="none" aria-hidden="true"><ellipse cx="7" cy="10" rx="4" ry="6" stroke="currentColor" stroke-width="1.5"/><ellipse cx="17" cy="10" rx="4" ry="6" stroke="currentColor" stroke-width="1.5"/></svg>双引擎</button>
          </div>
          <div class="mate-station-label">02 / 局部做旧 <small>叠加可调效果</small></div>
          <div class="mate-station-effect" data-effect="chips"><label><span>◌ 掉漆</span><output data-output="chips">0%</output></label><p>露出底层，留下细碎的飞行痕迹</p><input data-control="chips" type="range" min="0" max="100" step="1" value="0" aria-label="选中区域的掉漆程度"></div>
          <div class="mate-station-effect" data-effect="dust"><label><span>∴ 积灰</span><output data-output="dust">0%</output></label><p>让温暖的星尘，沉积在表面</p><input data-control="dust" type="range" min="0" max="100" step="1" value="0" aria-label="选中区域的积灰程度"></div>
          <div class="mate-station-divider"></div>
          <label class="mate-station-protect"><input type="checkbox" data-control="protect" checked><span><strong>显示驾驶舱保护区</strong><small>只切换提示层，保护始终生效</small></span></label>
          <div class="mate-station-actions"><button class="mate-station-save" type="button" data-action="complete" disabled>完成这次表面实验 ↗</button><button class="mate-station-reset" type="button" data-action="reset">重置</button></div>
          <p class="mate-station-status" role="status" aria-live="polite">试着提高掉漆或积灰，让飞船留下你的处理痕迹。</p>
        </aside>
      </div>
      <footer class="mate-station-footer"><span>浏览器材质示意 · 未运行 MATE 原程序，不输出 PBR</span><a class="mate-station-source" target="_blank" rel="noopener noreferrer">查看 MATE V2 案例 ↗</a></footer>
      <details class="mate-station-evidence"><summary>查看已公开原型截图 · 已记录证据</summary><p>下图来自早期飞行器实验，与上方模拟参数无关。MATE V2 的 12 项功能索引可直接查看选区保护、4K 烘焙和跨引擎验证案例。</p><div class="mate-station-evidence-grid"></div></details>
    </div>`;
  host.append(root);
  const $ = (selector) => root.querySelector(selector);
  const canvas = $('canvas');
  const context = canvas.getContext('2d');
  const status = $('.mate-station-status');
  const fallback = $('.mate-station-fallback');
  const complete = $('[data-action="complete"]');
  const controller = new AbortController();
  const signal = controller.signal;
  let destroyed = false;
  let animation = 0;
  let loaded = false;
  let finished = false;
  let width = 1;
  let height = 1;
  let dirty = true;
  let lastFrame = 0;
  const state = { region: 'body', compare: 68, protect: true, body: { chips: 0, dust: 0 }, engines: { chips: 0, dust: 0 } };
  const original = document.createElement('canvas');
  const treated = document.createElement('canvas');
  const layer = document.createElement('canvas');
  for (const item of [original, treated, layer]) { item.width = 475; item.height = 300; }
  const originalContext = original.getContext('2d');
  const treatmentContext = treated.getContext('2d');
  const layerContext = layer.getContext('2d');
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const path = (points) => { const result = new Path2D(); points.forEach(([x, y], i) => i ? result.lineTo(x, y) : result.moveTo(x, y)); result.closePath(); return result; };
  const body = path([[126,105],[167,73],[224,50],[278,35],[322,33],[371,43],[417,62],[428,83],[416,120],[385,153],[347,179],[301,205],[267,224],[232,211],[211,174],[192,151],[164,157]]);
  const engines = new Path2D();
  engines.ellipse(97, 174, 48, 62, .60, 0, Math.PI * 2);
  engines.ellipse(196, 211, 52, 64, .60, 0, Math.PI * 2);
  const cockpit = path([[275,40],[295,29],[327,30],[358,41],[380,59],[393,84],[384,108],[366,124],[338,133],[316,122],[301,103],[286,72]]);
  let seed = 72483;
  const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) | 0; return (seed >>> 0) / 4294967296; };
  const marks = Array.from({ length: 1050 }, () => ({ x: random() * 475, y: random() * 300, size: 1.0 + random() * 5.3, skew: .4 + random() * 1.2, turn: random() * Math.PI * 2, rank: random(), tone: random() }));
  const stars = Array.from({ length: 30 }, () => ({ x: random(), y: random(), size: .4 + random() * 1.1, alpha: .1 + random() * .3 }));

  function buildTreatment() {
    treatmentContext.clearRect(0, 0, 475, 300);
    treatmentContext.drawImage(original, 0, 0);
    for (const region of ['body', 'engines']) {
      const settings = state[region];
      if (!settings.chips && !settings.dust) continue;
      layerContext.clearRect(0, 0, 475, 300);
      layerContext.save();
      layerContext.clip(region === 'body' ? body : engines);
      if (settings.dust > 0) {
        const opacity = settings.dust / 100;
        const gradient = layerContext.createLinearGradient(90, 50, 240, 280);
        gradient.addColorStop(0, `rgba(246,211,171,${opacity * .09})`);
        gradient.addColorStop(.54, `rgba(193,149,108,${opacity * .32})`);
        gradient.addColorStop(1, `rgba(227,190,147,${opacity * .67})`);
        layerContext.fillStyle = gradient;
        layerContext.fillRect(0, 0, 475, 300);
        for (const mark of marks) {
          if (mark.rank > opacity * .85) continue;
          layerContext.fillStyle = mark.tone > .5 ? `rgba(245,222,187,${.1 + opacity * .27})` : `rgba(135,111,102,${opacity * .25})`;
          layerContext.beginPath();
          layerContext.ellipse(mark.x, mark.y, mark.size * 1.4, mark.size * .65, mark.turn, 0, Math.PI * 2);
          layerContext.fill();
        }
      }
      if (settings.chips > 0) {
        const amount = settings.chips / 100;
        for (const mark of marks) {
          if (mark.rank > amount * .56) continue;
          const size = mark.size * (.42 + amount * .62);
          layerContext.save();
          layerContext.translate(mark.x, mark.y);
          layerContext.rotate(mark.turn);
          layerContext.fillStyle = mark.tone > .74 ? 'rgba(193,239,224,.73)' : 'rgba(44,70,83,.78)';
          layerContext.beginPath();
          layerContext.moveTo(-size, 0);
          layerContext.lineTo(-size * .32, -size * .47);
          layerContext.lineTo(size * .93, -size * .20);
          layerContext.lineTo(size * .6, size * .54 * mark.skew);
          layerContext.lineTo(-size * .35, size * .32);
          layerContext.closePath();
          layerContext.fill();
          layerContext.strokeStyle = 'rgba(255,246,219,.48)';
          layerContext.lineWidth = .55;
          layerContext.beginPath();layerContext.moveTo(-size, .7);layerContext.lineTo(-size * .32, -size * .47 + .7);layerContext.lineTo(size * .93, -size * .2 + .7);layerContext.stroke();
          layerContext.restore();
        }
      }
      layerContext.restore();
      // The original sprite alpha prevents all effects from bleeding into space.
      layerContext.globalCompositeOperation = 'destination-in';
      layerContext.drawImage(original, 0, 0);
      // Cockpit is a permanently excluded region, regardless of overlay visibility.
      layerContext.globalCompositeOperation = 'destination-out';
      layerContext.fillStyle = '#000';
      layerContext.fill(cockpit);
      layerContext.globalCompositeOperation = 'source-over';
      treatmentContext.drawImage(layer, 0, 0);
    }
    dirty = false;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width); height = Math.max(1, rect.height);
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw(0);
  }

  function draw(time) {
    if (!context || destroyed) return;
    context.clearRect(0, 0, width, height);
    const centerX = width * .50;
    const centerY = height * .49;
    const spriteWidth = Math.min(width * .89, height * 1.38, 650);
    const scale = spriteWidth / 475;
    const float = (reducedMotion ?? media.matches) ? 0 : Math.sin(time * .0007) * 4;
    const spriteX = centerX - spriteWidth * .48;
    const spriteY = centerY - 147 * scale + float;
    const glow = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, width * .43);
    glow.addColorStop(0, '#a6ebe014');glow.addColorStop(.65, '#a6ebe004');glow.addColorStop(1, '#a6ebe000');
    context.fillStyle = glow;context.fillRect(0, 0, width, height);
    for (const star of stars) { context.globalAlpha = star.alpha;context.fillStyle = '#ffedcf';context.beginPath();context.arc(star.x * width, star.y * height, star.size, 0, Math.PI * 2);context.fill(); }
    context.globalAlpha = 1;
    const platformY = centerY + spriteWidth * .225;
    context.save();context.translate(centerX, platformY);context.scale(1,.20);
    context.fillStyle = '#17192c24';context.beginPath();context.arc(0,0,spriteWidth*.39,0,Math.PI*2);context.fill();
    context.strokeStyle = '#ffedcf23';context.lineWidth = 2;context.beginPath();context.arc(0,0,spriteWidth*.46,0,Math.PI*2);context.stroke();
    context.setLineDash([5,18]);context.strokeStyle = '#a6ebe032';context.beginPath();context.arc(0,0,spriteWidth*.52,0,Math.PI*2);context.stroke();context.restore();
    if (!loaded) return;
    if (dirty) buildTreatment();
    context.save();context.translate(spriteX, spriteY);context.scale(scale, scale);
    context.drawImage(original, 0, 0);
    const wipe = 475 * (1 - state.compare / 100);
    context.save();context.beginPath();context.rect(wipe,0,475-wipe,300);context.clip();context.drawImage(treated,0,0);context.restore();
    context.save();context.setLineDash([4,5]);context.lineWidth = 1 / scale;context.strokeStyle = '#ffedcf50';context.stroke(state.region === 'body' ? body : engines);context.restore();
    if (state.protect) {
      context.fillStyle = '#a6ebe02e';context.fill(cockpit);context.strokeStyle = '#a6ebe0cd';context.lineWidth = 1.5 / scale;context.stroke(cockpit);
      context.save();context.translate(360, 44);context.scale(1/scale,1/scale);context.strokeStyle = '#a6ebe096';context.lineWidth=1;context.beginPath();context.moveTo(0,0);context.lineTo(21,-27);context.lineTo(78,-27);context.stroke();context.fillStyle='#a6ebe0';context.font='10px "Trebuchet MS", sans-serif';context.fillText('保护区',28,-34);context.restore();
    }
    if (state.compare > 0 && state.compare < 100) {
      context.save();context.strokeStyle='#ffedcf72';context.lineWidth=1/scale;context.setLineDash([3/scale,6/scale]);context.beginPath();context.moveTo(wipe,30);context.lineTo(wipe,272);context.stroke();context.restore();
      context.save();context.translate(wipe,280);context.scale(1/scale,1/scale);context.fillStyle='#ffedcf';context.beginPath();context.arc(0,0,10,0,Math.PI*2);context.fill();context.strokeStyle='#242447';context.lineWidth=1.2;context.beginPath();context.moveTo(-2,-3);context.lineTo(-5,0);context.lineTo(-2,3);context.moveTo(2,-3);context.lineTo(5,0);context.lineTo(2,3);context.stroke();context.restore();
    }
    context.restore();
  }

  function tick(time) {
    if (destroyed) return;
    if (time - lastFrame > 30) { draw(time);lastFrame = time; }
    if (!(reducedMotion ?? media.matches)) animation = requestAnimationFrame(tick);
  }
  function renderSoon() { draw(performance.now()); }
  function hasEffects() { return ['body','engines'].some((region) => state[region].chips > 0 || state[region].dust > 0); }
  function syncControls() {
    for (const type of ['chips','dust']) { $(`[data-control="${type}"]`).value=state[state.region][type];$(`[data-output="${type}"]`).textContent=`${state[state.region][type]}%`; }
    root.querySelectorAll('[data-region]').forEach((button) => button.setAttribute('aria-pressed',String(button.dataset.region===state.region)));
    $('.mate-station-view-note').textContent=`${state.region==='body'?'机身':'双引擎'}已选中 · 驾驶舱始终受保护`;
    complete.disabled=!loaded||!hasEffects()||finished;
    renderSoon();
  }
  function reset() {
    state.body={chips:0,dust:0};state.engines={chips:0,dust:0};state.region='body';state.compare=68;state.protect=true;dirty=true;finished=false;
    $('[data-control="protect"]').checked=true;
    $('[data-control="compare"]').value=68;
    $('[data-control="compare"]').setAttribute('aria-valuetext','处理效果显示 68%');
    complete.textContent='完成这次表面实验 ↗';
    status.textContent='已还原干净表面。重新选择一个区域，继续试试看。';
    syncControls();
  }
  root.addEventListener('input', (event) => {
    const control=event.target.dataset.control;
    if (control==='chips'||control==='dust') {
      state[state.region][control]=Number(event.target.value);dirty=true;finished=false;complete.textContent='完成这次表面实验 ↗';
      status.textContent=`${state.region==='body'?'机身':'双引擎'}：掉漆 ${state[state.region].chips}% · 积灰 ${state[state.region].dust}%。驾驶舱未受处理。`;
      syncControls();
    } else if (control==='compare') {state.compare=Number(event.target.value);event.target.setAttribute('aria-valuetext',`处理效果显示 ${state.compare}%`);renderSoon();}
    else if (control==='protect') {state.protect=event.target.checked;renderSoon();}
  }, { signal });
  root.addEventListener('click', (event) => {
    const button=event.target.closest('button');if(!button)return;
    if(button.dataset.region){state.region=button.dataset.region;syncControls();}
    if(button.dataset.action==='exit')onExit();
    if(button.dataset.action==='reset')reset();
    if(button.dataset.action==='complete'&&loaded&&hasEffects()&&!finished){finished=true;complete.textContent='实验完成 ✓';complete.disabled=true;status.textContent='这次表面实验已完成。可以继续调参数，或返回星系探索。';onComplete();}
  },{signal});
  root.addEventListener('keydown',(event)=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();onExit();}},{signal});
  // Stop flight controls in the parent scene while interacting with station controls.
  root.addEventListener('keydown',(event)=>{event.stopPropagation();},{signal});
  root.addEventListener('keyup',(event)=>{event.stopPropagation();},{signal});

  const source=$('.mate-station-source');
  source.href = project.externalUrl;
  const english = new URLSearchParams(location.search).get('lang') === 'en';
  if (english) {
    $('.mate-station-footer span').textContent = 'Browser simulation only · No MATE runtime or PBR export';
    source.textContent = 'View MATE V2 case study ↗';
    $('.mate-station-evidence summary').textContent = 'View early prototype screenshots';
    $('.mate-station-evidence p').textContent = 'These aircraft images come from an earlier experiment, independent of the controls above. The 12-feature index in MATE V2 links to mask protection, 4K baking and cross-engine tests.';
  }
  for(const item of project?.gallery?.slice(0,2)||[]){
    const figure=document.createElement('figure');const img=document.createElement('img');const caption=document.createElement('figcaption');
    const label = english ? item.captionEn : item.captionZh;
    img.src=new URL(`../${item.src.replace(/^\.\//,'')}`,import.meta.url).href;img.alt=label;img.loading='lazy';caption.textContent=label;
    img.addEventListener('error',()=>{img.hidden=true;caption.textContent=label+(english?' (Image unavailable. See the case study.)':'（图像暂未加载，请查看公开案例）');},{signal});figure.append(img,caption);$('.mate-station-evidence-grid').append(figure);
  }
  const observer=typeof ResizeObserver==='function'?new ResizeObserver(resize):null;
  observer?.observe(canvas);window.addEventListener('resize',resize,{signal});
  const motionChange=()=>{cancelAnimationFrame(animation);renderSoon();if(!(reducedMotion ?? media.matches))animation=requestAnimationFrame(tick);};
  media.addEventListener?.('change',motionChange,{signal});
  resize();
  if(!(reducedMotion ?? media.matches))animation=requestAnimationFrame(tick);
  const atlas=new Image();
  Promise.all([
    fetch(new URL('./assets/asset-map.json',import.meta.url),{signal}).then((response)=>{if(!response.ok)throw new Error('Sprite map unavailable');return response.json();}),
    new Promise((resolve,reject)=>{atlas.onload=resolve;atlas.onerror=reject;atlas.src=new URL('./assets/atlas.png',import.meta.url).href;})
  ]).then(([map])=>{
    if(destroyed)return;
    const rect=map.ship;if(!Array.isArray(rect)||rect.length!==4)throw new Error('Ship sprite unavailable');
    originalContext.drawImage(atlas,...rect,0,0,475,300);loaded=true;dirty=true;fallback.hidden=true;syncControls();
  }).catch((error)=>{if(destroyed||error?.name==='AbortError')return;fallback.textContent='飞船图像暂未加载。请返回星系后再试。';complete.disabled=true;});
  requestAnimationFrame(()=>{if(!destroyed)$('[data-action="exit"]').focus({preventScroll:true});});
  return function cleanup(){destroyed=true;controller.abort();cancelAnimationFrame(animation);observer?.disconnect();atlas.onload=null;atlas.onerror=null;root.remove();};
}
