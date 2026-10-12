/** WORLDIR: an entirely synthetic, browser-local evidence/decision illustration. */
const SOURCE_URL = 'https://k-k-ing.github.io/kaixin-technical-art-portfolio/projects/worldir.html';
const TAU = Math.PI * 2;
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;

const css = `
.worldir-station{--wi-navy:#242447;--wi-cream:#ffedcf;--wi-mint:#a6ebe0;--wi-coral:#f39a8f;position:absolute;inset:0;overflow:auto;color:var(--wi-cream);background:radial-gradient(ellipse at 74% 46%,#363459 0%,#29294b 38%,#242447 74%);font:14px/1.55 'Trebuchet MS','DejaVu Sans','PingFang SC','Microsoft YaHei',sans-serif;isolation:isolate}
.worldir-station *{box-sizing:border-box}.worldir-station button,.worldir-station input{font:inherit}.worldir-station button,.worldir-station a,.worldir-station input,.worldir-station summary{touch-action:manipulation}.worldir-station button{cursor:pointer}.worldir-station button:disabled{cursor:default;opacity:.45}.worldir-station button:focus-visible,.worldir-station a:focus-visible,.worldir-station input:focus-visible,.worldir-station summary:focus-visible,.worldir-station canvas:focus-visible{outline:3px solid var(--wi-mint);outline-offset:5px}.worldir-station a{color:var(--wi-mint)}.worldir-station [hidden]{display:none!important}
.worldir-station .wi-shell{max-width:1580px;min-height:100%;margin:auto;padding:30px 42px 20px;display:flex;flex-direction:column}.worldir-station .wi-top{display:flex;align-items:center;justify-content:space-between;gap:20px}.worldir-station .wi-wordmark{display:flex;align-items:center;gap:12px;font-size:11px;letter-spacing:.22em}.worldir-station .wi-symbol{height:32px;width:32px;display:grid;place-items:center;border:1px solid #a6ebe047;border-radius:12px;color:var(--wi-mint);font-size:22px;letter-spacing:0}.worldir-station .wi-exit{border:1px solid #ffedcf30;border-radius:30px;background:#ffedcf08;color:var(--wi-cream);padding:10px 18px;font-size:12px}.worldir-station .wi-exit:hover{background:#ffedcf16}
.worldir-station .wi-main{display:grid;grid-template-columns:minmax(260px,335px) minmax(0,1fr);gap:32px;flex:1;align-items:center;padding:34px 0 26px;min-height:560px}.worldir-station .wi-controls{position:relative;z-index:2}.worldir-station .wi-kicker{font-size:10px;letter-spacing:.23em;color:var(--wi-mint);margin:0 0 12px}.worldir-station h1{font-size:clamp(32px,3.4vw,48px);line-height:1.13;font-weight:600;letter-spacing:-.06em;margin:0 0 15px}.worldir-station h1 span{font-size:.62em;letter-spacing:.04em;display:block;margin-top:13px;font-weight:400}.worldir-station .wi-intro{font-size:13px;line-height:1.85;color:#ffedcfaa;max-width:300px;margin:0 0 24px}.worldir-station .wi-steps{display:flex;gap:5px;margin:0 0 23px;padding:0;list-style:none}.worldir-station .wi-steps li{flex:1;font-size:10px;letter-spacing:.02em;color:#ffedcf6b;border-top:2px solid #ffedcf20;padding-top:9px}.worldir-station .wi-steps li[data-active=true]{border-color:var(--wi-mint);color:var(--wi-mint)}
.worldir-station .wi-action{width:100%;border:0;border-radius:14px;padding:14px 17px;display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:600;transition:transform .15s,background .15s}.worldir-station .wi-action:not(:disabled):hover{transform:translateY(-2px)}.worldir-station .wi-scan{background:var(--wi-mint);color:var(--wi-navy)}.worldir-station .wi-compile{background:var(--wi-cream);color:var(--wi-navy);margin-top:18px}.worldir-station .wi-action b{font-size:19px;font-weight:400;line-height:1}.worldir-station .wi-range-group{margin-top:22px}.worldir-station .wi-label-row{display:flex;align-items:center;justify-content:space-between;font-size:12px;margin-bottom:10px}.worldir-station .wi-threshold-output{color:var(--wi-mint);font-variant-numeric:tabular-nums;border:1px solid #a6ebe03c;padding:2px 8px;border-radius:8px}.worldir-station .wi-range{width:100%;height:18px;cursor:pointer;accent-color:var(--wi-mint);margin:0}.worldir-station .wi-range:disabled{opacity:.45;cursor:default}.worldir-station .wi-range-ends{display:flex;justify-content:space-between;font-size:10px;color:#ffedcf75;margin-top:3px}.worldir-station .wi-count{font-size:11px;line-height:1.6;color:#ffedcf96;margin:10px 0 0;min-height:18px}
.worldir-station .wi-infer{display:flex;align-items:center;gap:12px;border-top:1px solid #ffedcf17;padding-top:20px;margin-top:20px;cursor:pointer}.worldir-station .wi-infer input{appearance:none;-webkit-appearance:none;width:36px;height:22px;flex:0 0 36px;border-radius:20px;background:#171832;border:1px solid #ffedcf3a;position:relative;cursor:pointer;margin:0}.worldir-station .wi-infer input:before{content:'';position:absolute;left:3px;top:3px;width:14px;height:14px;border-radius:50%;background:#ffedcf70;transition:transform .18s}.worldir-station .wi-infer input:checked{background:#f39a8f35;border-color:#f39a8f80}.worldir-station .wi-infer input:checked:before{transform:translateX(14px);background:var(--wi-coral)}.worldir-station .wi-infer input:disabled{opacity:.45;cursor:default}.worldir-station .wi-infer strong{font-weight:400;font-size:12px;display:block}.worldir-station .wi-infer small{font-size:10px;color:#ffedcf82;display:block;margin-top:3px}.worldir-station .wi-coral-dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--wi-coral);vertical-align:middle;margin-right:5px}.worldir-station .wi-status{margin:17px 0 0;color:#ffedcfaf;font-size:11px;min-height:36px;line-height:1.65}.worldir-station .wi-reset{background:none;border:0;border-bottom:1px solid #ffedcf30;color:#ffedcf80;padding:2px 0;font-size:10px;margin-top:6px}
.worldir-station .wi-stage{position:relative;min-width:0;height:540px;align-self:stretch;display:flex;align-items:center;justify-content:center}.worldir-station .wi-canvas{display:block;width:100%;height:100%;min-height:430px;touch-action:none;cursor:grab;border-radius:30px}.worldir-station .wi-canvas:active{cursor:grabbing}.worldir-station .wi-stage-tag{position:absolute;top:15px;left:26px;font-size:9px;letter-spacing:.16em;color:#ffedcf70;pointer-events:none}.worldir-station .wi-live-dot{display:inline-block;vertical-align:middle;width:5px;height:5px;border-radius:50%;background:var(--wi-mint);margin-right:7px}.worldir-station .wi-model-label{position:absolute;top:14px;right:22px;border:1px solid #ffedcf20;border-radius:8px;padding:5px 8px;font-size:9px;letter-spacing:.09em;color:#ffedcf7e}.worldir-station .wi-stage-bottom{position:absolute;bottom:10px;left:0;right:0;display:flex;align-items:center;flex-direction:column;gap:12px;pointer-events:none}.worldir-station .wi-legend{display:flex;justify-content:center;gap:18px;font-size:10px;color:#ffedcf9b}.worldir-station .wi-legend i{display:inline-block;width:6px;height:6px;margin-right:6px;border-radius:50%;background:var(--wi-mint)}.worldir-station .wi-legend .wi-inferred-key{background:var(--wi-coral)}.worldir-station .wi-orbit-hint{font-size:10px;color:#ffedcf60;letter-spacing:.05em}.worldir-station .wi-orbit-tools{position:absolute;right:8px;top:50%;display:flex;flex-direction:column;gap:7px}.worldir-station .wi-orbit-tools button{height:30px;width:30px;padding:0;border:1px solid #ffedcf1f;border-radius:50%;color:#ffedcf91;background:#24244755;font-size:15px}.worldir-station .wi-orbit-tools button:hover{color:var(--wi-mint);border-color:#a6ebe06b}
.worldir-station .wi-footer{border-top:1px solid #ffedcf15;display:grid;grid-template-columns:1fr auto;align-items:start;gap:14px;padding-top:17px}.worldir-station .wi-disclosure{font-size:10px;color:#ffedcf78;line-height:1.7;margin:0}.worldir-station .wi-evidence{font-size:10px;text-align:right;max-width:460px}.worldir-station .wi-evidence summary{cursor:pointer;color:#ffedcfae;list-style:none}.worldir-station .wi-evidence summary::-webkit-details-marker{display:none}.worldir-station .wi-evidence summary:after{content:' ＋';color:var(--wi-mint)}.worldir-station .wi-evidence[open] summary:after{content:' −'}.worldir-station .wi-evidence p{color:#ffedcf8a;margin:10px 0 8px;line-height:1.8}.worldir-station .wi-evidence a{display:inline-block;margin-top:4px;text-underline-offset:4px}.worldir-station .wi-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
@media(min-width:1400px){.worldir-station .wi-main{gap:80px}.worldir-station .wi-stage{height:620px}}
@media(max-width:850px){.worldir-station .wi-shell{padding:22px 25px 18px}.worldir-station .wi-main{grid-template-columns:270px minmax(0,1fr);gap:8px}.worldir-station .wi-stage{height:520px}.worldir-station .wi-stage-tag{left:10px}.worldir-station .wi-model-label{display:none}.worldir-station .wi-legend{gap:11px;font-size:9px}.worldir-station .wi-orbit-hint{font-size:9px}}
@media(max-width:640px){.worldir-station .wi-shell{padding:18px 21px 23px}.worldir-station .wi-wordmark{font-size:9px;letter-spacing:.16em;gap:9px}.worldir-station .wi-symbol{width:27px;height:27px;font-size:18px}.worldir-station .wi-exit{padding:8px 13px;font-size:11px}.worldir-station .wi-main{display:flex;flex-direction:column;gap:0;min-height:0;padding:21px 0}.worldir-station .wi-controls{display:contents}.worldir-station .wi-heading{order:0;width:100%}.worldir-station h1{font-size:33px;letter-spacing:-.05em;margin-bottom:8px}.worldir-station h1 span{display:inline;font-size:.49em;margin-left:15px;letter-spacing:.05em}.worldir-station .wi-kicker{font-size:9px;margin-bottom:8px}.worldir-station .wi-intro{max-width:100%;font-size:11px;line-height:1.7;margin-bottom:0}.worldir-station .wi-stage{order:1;width:100%;height:350px;min-height:350px;margin:0 -10px}.worldir-station .wi-canvas{min-height:350px}.worldir-station .wi-stage-tag{top:19px;left:4px;font-size:8px}.worldir-station .wi-stage-bottom{bottom:3px;gap:5px}.worldir-station .wi-orbit-tools{right:0;top:42%}.worldir-station .wi-control-body{order:2;width:100%;margin-top:18px}.worldir-station .wi-steps{margin-bottom:16px}.worldir-station .wi-range-group{margin-top:17px}.worldir-station .wi-compile{margin-top:14px}.worldir-station .wi-infer{padding-top:16px;margin-top:16px}.worldir-station .wi-status{min-height:0;margin-top:14px}.worldir-station .wi-footer{grid-template-columns:1fr;gap:10px;padding-top:14px}.worldir-station .wi-evidence{text-align:left;max-width:none}.worldir-station .wi-disclosure{font-size:9px}.worldir-station .wi-reset{margin-top:12px}}
@media(prefers-reduced-motion:reduce){.worldir-station *{transition:none!important}}
`;

function seeded(seed) {
  let state = seed >>> 0;
  return () => ((state = (1664525 * state + 1013904223) >>> 0) / 4294967296);
}
function rectangle(x, y, width, height) {
  return [[x - width / 2, y], [x + width / 2, y], [x + width / 2, y + height], [x - width / 2, y + height]];
}
function createFixture() {
  const parts = [];
  let index = 0;
  for (const side of [-1, 1]) {
    for (let level = 0; level < 4; level++) {
      const inferred = side === 1 && level === 1;
      parts.push({ id: `pillar-${side}-${level}`, polygon: rectangle(side * 1.4, .13 + level * .48, .68, .455), depth: .8, inferred, score: [.91, .67, .84, .58, .94, 0, .74, .89][index++], center: [side * 1.4, .35 + level * .48, 0] });
    }
  }
  for (let i = 0; i < 9; i++) {
    const a = i * Math.PI / 9 + .015, b = (i + 1) * Math.PI / 9 - .015;
    const polygon = [[1.07 * Math.cos(a), 2.01 + 1.07 * Math.sin(a)], [1.73 * Math.cos(a), 2.01 + 1.73 * Math.sin(a)], [1.73 * Math.cos(b), 2.01 + 1.73 * Math.sin(b)], [1.07 * Math.cos(b), 2.01 + 1.07 * Math.sin(b)]];
    const inferred = i === 2 || i === 5;
    const angle = (a + b) / 2;
    parts.push({ id: `arch-${i}`, polygon, depth: .86, inferred, score: [.87, .71, 0, .81, .95, 0, .65, .78, .9][i], center: [1.4 * Math.cos(angle), 2.01 + 1.4 * Math.sin(angle), 0] });
  }
  const random = seeded(19307), points = [];
  parts.filter(part => !part.inferred).forEach((part, partIndex) => {
    const polygon = part.polygon;
    for (let i = 0; i < 100; i++) {
      const u = random(), v = random(), face = Math.floor(random() * 4);
      let x, y, z;
      if (face < 2) {
        x = mix(mix(polygon[0][0], polygon[1][0], u), mix(polygon[3][0], polygon[2][0], u), v);
        y = mix(mix(polygon[0][1], polygon[1][1], u), mix(polygon[3][1], polygon[2][1], u), v);
        z = face === 0 ? -part.depth / 2 : part.depth / 2;
      } else {
        const edge = Math.floor(random() * 4), p = polygon[edge], q = polygon[(edge + 1) % 4];
        x = mix(p[0], q[0], u); y = mix(p[1], q[1], u); z = (v - .5) * part.depth;
      }
      points.push({ x: x + (random() - .5) * .035, y: y + (random() - .5) * .035, z: z + (random() - .5) * .035, score: clamp(part.score + (random() - .5) * .18, .1, 1), partId: part.id, phase: random() * TAU, radius: .8 + random() * 1.1, index: partIndex });
    }
  });
  for (let i = 0; i < 180; i++) points.push({ x: (random() - .5) * 4.7, y: random() * 4.1, z: (random() - .5) * 2.1, score: .08 + random() * .36, partId: null, phase: random() * TAU, radius: .6 + random(), index: 0 });
  return { parts, points };
}

export function mount(host, { onExit = () => {}, onComplete = () => {}, reducedMotion } = {}) {
  const root = document.createElement('section');
  root.className = 'worldir-station';
  root.setAttribute('aria-label', 'WORLDIR 场景编译互动站');
  root.innerHTML = `<style>${css}</style><div class="wi-shell">
    <header class="wi-top"><div class="wi-wordmark"><span class="wi-symbol" aria-hidden="true">⌒</span><span>KIAN'S PLAYGROUND / WORLDIR</span></div><button class="wi-exit" type="button" data-action="exit">返回星系 ↗</button></header>
    <main class="wi-main"><aside class="wi-controls"><div class="wi-heading"><p class="wi-kicker">01 / THE SCENE COMPILER</p><h1>碎片，有迹可循。<span>WORLDIR 场景编译站</span></h1><p class="wi-intro">从漂浮的点里，找回一座小小拱门。<br>保留证据，也给未知留一点空间。</p></div>
    <div class="wi-control-body"><ol class="wi-steps" aria-label="演示进度"><li data-step="0" data-active="true">01 扫描证据</li><li data-step="1" data-active="false">02 接受结构</li><li data-step="2" data-active="false">03 设计推断</li></ol>
    <button type="button" class="wi-action wi-scan" data-action="scan"><span>扫描合成点云</span><b aria-hidden="true">⌁</b></button>
    <div class="wi-range-group"><label class="wi-label-row"><span>合成支持分数阈值</span><output class="wi-threshold-output">0.40</output></label><input class="wi-range" aria-label="合成支持分数阈值" type="range" min="20" max="90" step="1" value="40" disabled><div class="wi-range-ends"><span>保留更多点</span><span>保留高分点</span></div><p class="wi-count">扫描后，可筛选演示点云。</p></div>
    <button type="button" class="wi-action wi-compile" data-action="compile" disabled><span>接受支持结构并编译</span><b aria-hidden="true">↗</b></button>
    <label class="wi-infer"><input type="checkbox" disabled aria-label="显示设计推断补全"><span><strong><i class="wi-coral-dot" aria-hidden="true"></i>试试设计推断补全</strong><small>珊瑚色补块有独立来源，不算作证据。</small></span></label>
    <p class="wi-status" role="status" aria-live="polite">先扫描，看看哪些碎片有合成输入支持。</p><button type="button" class="wi-reset" data-action="reset">从头再试一次</button></div></aside>
    <div class="wi-stage"><div class="wi-stage-tag"><i class="wi-live-dot"></i><span data-stage-label>AWAITING SCAN</span></div><span class="wi-model-label">FIXTURE 01 / LITTLE ARCH</span><canvas class="wi-canvas" tabindex="0" role="img" aria-label="可旋转的合成拱门点云。拖动或用左右方向键旋转，上下方向键调整视角，Home 恢复视角。"></canvas><div class="wi-orbit-tools" aria-label="视角控制"><button type="button" data-action="left" aria-label="向左旋转">↶</button><button type="button" data-action="home" aria-label="恢复初始视角">⌂</button><button type="button" data-action="right" aria-label="向右旋转">↷</button></div><div class="wi-stage-bottom"><div class="wi-legend"><span><i></i>源支持 · 合成输入</span><span><i class="wi-inferred-key"></i>设计推断 · 可选</span></div><span class="wi-orbit-hint">拖动拱门环视 · 方向键也可以</span></div><p class="wi-sr" data-model-summary></p></div></main>
    <footer class="wi-footer"><p class="wi-disclosure">浏览器交互示意 · 合成输入，未连接真实 Accepted Scene Graph / Provider / UE<br>这里的小拱门是独立教学场景；分数和数量仅描述本页合成数据，不代表重建准确率。</p><details class="wi-evidence"><summary>公开项目与验证边界</summary><p>原项目将证据、提案和接受决策分开，再编译固定 Build Plan。公开的历史地板案例记录了 6 处源支持、3 处显式推断放置，它们共享一个网格，与本页小拱门不同。</p><p>v2 Core 使用合成输入；Blender 验证待审查且含环境受阻项。真实 Provider 贯通、v2 Unreal 实际执行仍待验证；源单位未经米制标定。</p><a href="${SOURCE_URL}" target="_blank" rel="noopener noreferrer">阅读 WORLDIR 公开案例 ↗</a></details></footer></div>`;
  host.appendChild(root);
  const $ = selector => root.querySelector(selector);
  const canvas = $('.wi-canvas'), ctx = canvas.getContext('2d');
  const scanButton = $('[data-action="scan"]'), compileButton = $('[data-action="compile"]');
  const range = $('.wi-range'), inferToggle = $('.wi-infer input');
  const fixture = createFixture();
  const reduced = reducedMotion ?? (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  let width = 600, height = 540, dpr = 1, angle = -.47, tilt = .47;
  let phase = 'idle', threshold = .4, inferred = false, scanStart = 0, buildStart = 0, built = 0;
  let time = 0, last = 0, raf = 0, destroyed = false, completed = false, drag = null;
  let activeParts = [], visiblePoints = [], acceptedIds = new Set();
  const listeners = [];
  const listen = (target, type, fn, options) => { target.addEventListener(type, fn, options); listeners.push(() => target.removeEventListener(type, fn, options)); };
  function status(text) { $('.wi-status').textContent = text; }
  function recompute() {
    activeParts = fixture.parts.filter(part => !part.inferred && part.score >= threshold);
    visiblePoints = fixture.points.filter(point => point.score >= threshold);
    $('.wi-threshold-output').textContent = threshold.toFixed(2);
    range.setAttribute('aria-valuetext', `${threshold.toFixed(2)}，仅为合成支持分数`);
    $('.wi-count').textContent = phase === 'idle' ? '扫描后，可筛选演示点云。' : `演示保留 ${visiblePoints.length} / ${fixture.points.length} 个点 · ${activeParts.length} 个支持构件`;
    root.dataset.phase = phase; root.dataset.threshold = threshold.toFixed(2);
    root.dataset.visiblePoints = String(visiblePoints.length);
    root.dataset.supportedParts = String(activeParts.length);
    root.dataset.inferred = String(inferred);
    root.dataset.acceptedParts = String(acceptedIds.size);
    $('[data-model-summary]').textContent = `当前为${phase === 'built' ? '已接受结构' : '合成点云'}。阈值 ${threshold.toFixed(2)}；保留 ${visiblePoints.length} 个合成点；支持 ${activeParts.length} 个构件。${inferred ? '另显示 3 个珊瑚色设计推断构件。' : '未显示设计推断构件。'}`;
  }
  function syncUI() {
    const ready = phase === 'evidence' || phase === 'built';
    range.disabled = !ready;
    scanButton.disabled = phase === 'scanning' || phase === 'building';
    scanButton.querySelector('span').textContent = phase === 'scanning' ? '正在显现合成证据…' : phase === 'idle' ? '扫描合成点云' : '重新扫描合成点云';
    compileButton.disabled = phase !== 'evidence' || !activeParts.length;
    compileButton.querySelector('span').textContent = phase === 'building' ? '正在编译接受的结构…' : phase === 'built' ? '已接受支持结构 ✓' : '接受支持结构并编译';
    inferToggle.disabled = phase !== 'built'; inferToggle.checked = inferred;
    $('[data-stage-label]').textContent = { idle: 'AWAITING SCAN', scanning: 'REVEALING SYNTHETIC EVIDENCE', evidence: 'POINT CLOUD / EVIDENCE', building: 'COMPILING ACCEPTED STRUCTURE', built: inferred ? 'SUPPORTED + INFERRED' : 'SOURCE-SUPPORTED STRUCTURE' }[phase];
    root.querySelectorAll('[data-step]').forEach((step, i) => { step.dataset.active = String(i === 0 || (i === 1 && (phase === 'building' || phase === 'built')) || (i === 2 && inferred)); });
    recompute();
  }
  function scan() {
    phase = 'scanning'; inferred = false; acceptedIds.clear(); built = 0; scanStart = time;
    status('扫描光带正在显现合成输入。缺失的位置仍然留白。'); syncUI();
    if (reduced) finishScan();
  }
  function finishScan() { phase = 'evidence'; status('证据已显现。调节阈值，观察点群与可接受构件的变化。'); syncUI(); }
  function compile() {
    if (phase !== 'evidence' || !activeParts.length) return;
    acceptedIds = new Set(activeParts.map(part => part.id)); phase = 'building'; built = 0; buildStart = time;
    status('把本次接受的支持构件编译为演示结构，保留所有未支持的缺口。'); syncUI();
    if (reduced) finishBuild();
  }
  function finishBuild() {
    phase = 'built'; built = 1;
    status('支持结构已接受。缺口仍在；你可以单独打开珊瑚色设计推断。'); syncUI();
    if (!completed) { completed = true; onComplete(); }
  }
  function reset() {
    phase = 'idle'; threshold = .4; range.value = '40'; inferred = false; acceptedIds.clear(); built = 0; angle = -.47; tilt = .47;
    status('先扫描，看看哪些碎片有合成输入支持。'); syncUI();
  }
  listen(scanButton, 'click', scan); listen(compileButton, 'click', compile);
  listen(range, 'input', () => {
    threshold = Number(range.value) / 100;
    if (phase === 'built') { phase = 'evidence'; acceptedIds.clear(); built = 0; inferred = false; }
    status('阈值只筛选本页合成数据。请查看保留的点群，再接受当前结构。'); syncUI();
  });
  listen(inferToggle, 'change', () => {
    if (phase !== 'built') return;
    inferred = inferToggle.checked;
    status(inferred ? '3 个珊瑚色构件是设计推断，有独立来源。它们不会被计入源支持结构。' : '已隐藏设计推断。现在只显示本次接受的源支持结构。'); syncUI();
  });
  listen($('[data-action="reset"]'), 'click', reset);
  listen($('[data-action="exit"]'), 'click', () => onExit());
  listen($('[data-action="left"]'), 'click', () => { angle -= .28; });
  listen($('[data-action="right"]'), 'click', () => { angle += .28; });
  listen($('[data-action="home"]'), 'click', () => { angle = -.47; tilt = .47; });
  listen(root, 'keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); onExit(); }
  });
  listen(canvas, 'keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home'].includes(event.key)) return;
    event.preventDefault(); event.stopPropagation();
    if (event.key === 'ArrowLeft') angle -= .13;
    if (event.key === 'ArrowRight') angle += .13;
    if (event.key === 'ArrowUp') tilt = clamp(tilt + .05, .2, .85);
    if (event.key === 'ArrowDown') tilt = clamp(tilt - .05, .2, .85);
    if (event.key === 'Home') { angle = -.47; tilt = .47; }
  });
  listen(canvas, 'pointerdown', event => {
    if (event.button !== undefined && event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    canvas.setPointerCapture?.(event.pointerId); canvas.focus({ preventScroll: true });
  });
  listen(canvas, 'pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    angle += (event.clientX - drag.x) * .009;
    tilt = clamp(tilt + (event.clientY - drag.y) * .0035, .2, .85);
    drag.x = event.clientX; drag.y = event.clientY;
  });
  const release = event => { if (drag && (!event || event.pointerId === drag.id)) drag = null; };
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(type => listen(canvas, type, release));
  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width || 600); height = Math.max(1, rect.height || 540);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
  }
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  if (observer) observer.observe(canvas); else listen(window, 'resize', resize);
  function project(x, y, z) {
    const scale = Math.min(width / 6.35, height / 5.5);
    const rx = x * Math.cos(angle) - z * Math.sin(angle), rz = x * Math.sin(angle) + z * Math.cos(angle);
    return { x: width * .48 + rx * scale, y: height * .72 + (rz * Math.sin(tilt) - y * Math.cos(tilt)) * scale, depth: rz * Math.cos(tilt) + y * Math.sin(tilt), scale };
  }
  function path(points) {
    ctx.beginPath(); points.forEach((point, i) => { i ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y); }); ctx.closePath();
  }
  function polygon(points, fill, stroke, lineWidth = 1) {
    path(points); if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lineWidth; ctx.stroke(); }
  }
  function worldLine(a, b, color, lineWidth = 1) {
    const p = project(...a), q = project(...b);
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.stroke();
  }
  function ring(rx, rz, y, color, dash = []) {
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) { const a = i / 80 * TAU, p = project(Math.cos(a) * rx, y, Math.sin(a) * rz); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); }
    ctx.strokeStyle = color; ctx.lineWidth = 1; ctx.setLineDash(dash); ctx.stroke(); ctx.setLineDash([]);
  }
  function circle(x, y, radius, fill) { ctx.beginPath(); ctx.arc(x, y, radius, 0, TAU); ctx.fillStyle = fill; ctx.fill(); }
  function facesFor(part, lift = 0) {
    const front = part.polygon.map(([x, y]) => project(x, y + lift, -part.depth / 2));
    const back = part.polygon.map(([x, y]) => project(x, y + lift, part.depth / 2));
    const faces = [{ points: front, shade: 1 }, { points: back, shade: 0 }];
    for (let i = 0; i < part.polygon.length; i++) faces.push({ points: [front[i], front[(i + 1) % 4], back[(i + 1) % 4], back[i]], shade: i === 2 ? 2 : 1 });
    return faces.map(face => ({ ...face, depth: face.points.reduce((sum, p) => sum + p.depth, 0) / face.points.length, inferred: part.inferred, id: part.id }));
  }
  function drawPlatform() {
    const outline = [];
    for (let i = 0; i < 44; i++) { const a = i / 44 * TAU, r = 1 + Math.sin(a * 5 + .5) * .035; outline.push([Math.cos(a) * 2.43 * r, Math.sin(a) * 1.65 * r]); }
    const lower = outline.map(([x,z]) => project(x, -.38, z)), upper = outline.map(([x,z]) => project(x, -.03, z));
    const baseFaces = outline.map((_, i) => ({ points: [upper[i], upper[(i + 1) % outline.length], lower[(i + 1) % outline.length], lower[i]], depth: (upper[i].depth + upper[(i + 1) % outline.length].depth) / 2 }));
    baseFaces.sort((a, b) => a.depth - b.depth).forEach(face => polygon(face.points, '#50526d'));
    polygon(upper, '#68677f', '#8a889a', 1);
    ring(2.05, 1.32, 0, '#ffedcf21');
    for (let i = -2; i <= 2; i++) {
      worldLine([i * .7, 0, -1.02], [i * .7, 0, 1.02], '#ffedcf0d');
      worldLine([-1.85, 0, i * .45], [1.85, 0, i * .45], '#ffedcf0d');
    }
    ring(2.85, 1.97, -.43, '#a6ebe031', [3, 7]);
    // Rounded moss patches and small pebbles make the neutral stage feel inhabited.
    for (const [x,z,r] of [[-1.86,.55,.17],[1.72,.84,.14],[-.8,-.91,.12]]) {
      const p = project(x,.04,z); ctx.save(); ctx.translate(p.x,p.y); ctx.scale(1,.48); circle(0,0,p.scale*r,'#a6ebe053'); ctx.restore();
    }
    for (const [x,z,r] of [[-1.88,.9,.075],[1.96,.48,.06],[-1.8,-.7,.05],[1.38,1,.09]]) {
      const p = project(x,.06,z); ctx.save(); ctx.translate(p.x,p.y); ctx.scale(1,.65); circle(0,0,p.scale*r,'#b1a7aa'); ctx.restore();
    }
  }
  function draw() {
    if (!ctx) return;
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,width,height);
    const center = project(0,1.6,0);
    const glow = ctx.createRadialGradient(center.x,center.y,5,center.x,center.y,Math.min(width,height)*.53);
    glow.addColorStop(0,'#a6ebe00a'); glow.addColorStop(1,'#a6ebe000'); ctx.fillStyle=glow; ctx.fillRect(0,0,width,height);
    for (let i=0;i<28;i++) { const x=(Math.sin(i*93.2)*.5+.5)*width, y=(Math.sin(i*23.9)*.5+.5)*height*.84; circle(x,y,i%5===0?1.4:.8,'#ffedcf'+(i%4===0?'48':'20')); }
    const shadow = project(0,-.85,0); ctx.save(); ctx.translate(shadow.x,shadow.y); ctx.scale(1,.24); const gradient=ctx.createRadialGradient(0,0,1,0,0,width*.32);gradient.addColorStop(0,'#12122d55');gradient.addColorStop(1,'#12122d00');ctx.fillStyle=gradient;ctx.beginPath();ctx.arc(0,0,width*.32,0,TAU);ctx.fill();ctx.restore();
    drawPlatform();
    // Untouched source gaps have only a quiet dashed hint, never minted support.
    if (phase === 'idle' || phase === 'scanning' || phase === 'evidence') {
      ctx.setLineDash([2,5]);
      fixture.parts.filter(part => !part.inferred).forEach(part => {
        const contour = part.polygon.map(([x,y]) => project(x,y,-part.depth/2));
        polygon(contour,null,phase==='idle'?'#a6ebe019':'#a6ebe01b');
      }); ctx.setLineDash([]);
    }
    if (phase === 'building' || phase === 'built') {
      const faces = [];
      const accepted = fixture.parts.filter(part => acceptedIds.has(part.id));
      accepted.forEach((part, i) => {
        const progress = reduced ? 1 : clamp(built * 1.65 - i / Math.max(1,accepted.length) * .65,0,1);
        if (progress <= 0) return;
        const lift = (1-progress)*(1-progress)*.8;
        for (const face of facesFor(part,lift)) faces.push({...face,alpha:progress});
      });
      if (inferred) fixture.parts.filter(part => part.inferred).forEach(part => { for (const face of facesFor(part)) faces.push({...face,alpha:1}); });
      faces.sort((a,b) => a.depth-b.depth).forEach(face => {
        ctx.globalAlpha=face.alpha;
        const colors=face.inferred?['#efa49a','#b87379','#ffd0b4']:['#a6ebe0','#72b5b3','#d4f9e8'];
        polygon(face.points,colors[face.shade],face.inferred?'#795c72':'#598f99',1.1);
      }); ctx.globalAlpha=1;
    }
    const scanProgress = phase==='scanning'?clamp((time-scanStart)/1.55,0,1):1;
    const points=phase==='idle'?fixture.points:visiblePoints;
    const prepared=points.map(point=>({point,screen:project(point.x,point.y,point.z)})).sort((a,b)=>a.screen.depth-b.screen.depth);
    prepared.forEach(({point,screen}) => {
      if (phase==='scanning' && point.y > scanProgress * 4.1) return;
      let alpha=phase==='idle'?.2:phase==='built'||phase==='building'?.15:.85;
      if ((phase==='built'||phase==='building') && !acceptedIds.has(point.partId)) alpha=.24;
      if (phase==='idle') alpha*=.6+.4*Math.sin(point.phase+(reduced?0:time*.8))**2;
      ctx.globalAlpha=alpha;
      const wobble=phase==='idle'&&!reduced?Math.sin(time*.7+point.phase)*1.2:0;
      circle(screen.x+wobble,screen.y,point.radius*(width<400?.72:1),point.partId?'#a6ebe0':'#ffedcf');
    }); ctx.globalAlpha=1;
    if (phase==='scanning') {
      const y=scanProgress*4.1, a=project(-2.15,y,-.75),b=project(2.15,y,-.75),c=project(2.15,y,.75),d=project(-2.15,y,.75);
      polygon([a,b,c,d],'#a6ebe00c','#a6ebe08a',1.2);
      const p=project(0,y,0);const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,85);g.addColorStop(0,'#a6ebe01c');g.addColorStop(1,'#a6ebe000');ctx.fillStyle=g;ctx.fillRect(p.x-85,p.y-85,170,170);
    }
    // The surveying companion hovers beyond the plinth, outside the geometry.
    const drone = project(-2.25,2.45,-.4), bob=reduced?0:Math.sin(time*1.5)*3;
    ctx.save();ctx.translate(drone.x,drone.y+bob);ctx.rotate(-.12);ctx.fillStyle='#ffedcf';ctx.beginPath();ctx.ellipse(0,0,13,10,0,0,TAU);ctx.fill();ctx.fillStyle='#42425f';ctx.beginPath();ctx.ellipse(1,1,8,5,0,0,TAU);ctx.fill();circle(3,1,2,phase==='idle'?'#f39a8f':'#a6ebe0');ctx.strokeStyle='#a6ebe05a';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(0,-12,19,4,0,0,TAU);ctx.stroke();ctx.restore();
  }
  function frame(now) {
    if (destroyed) return;
    const dt = last ? Math.min((now-last)/1000,.05) : 0; last=now;
    if (!document.hidden) {
      time+=dt;
      if (phase==='scanning' && time-scanStart>=1.55) finishScan();
      if (phase==='building') { built=clamp((time-buildStart)/1.2,0,1); if (built>=1) finishBuild(); }
      draw();
    }
    if (!destroyed) raf=requestAnimationFrame(frame);
  }
  resize(); syncUI();
  if (ctx) raf=requestAnimationFrame(frame);
  else {
    status('此浏览器无法显示 Canvas。你仍可扫描合成数据、调整阈值并接受支持结构。');
    // Without a Canvas context, keep the semantic controls usable without animation.
    listen(scanButton,'click',()=>{if(phase==='scanning')finishScan();});
    listen(compileButton,'click',()=>{if(phase==='building')finishBuild();});
  }
  return () => {
    if (destroyed) return;
    destroyed=true; cancelAnimationFrame(raf); observer?.disconnect(); listeners.forEach(remove=>remove());
    if (drag && canvas.hasPointerCapture?.(drag.id)) canvas.releasePointerCapture(drag.id);
    drag=null; root.remove();
  };
}
