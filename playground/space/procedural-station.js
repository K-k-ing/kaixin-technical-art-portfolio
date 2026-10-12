import { PROJECTS } from '../projects-data.js';

/** A local Canvas teaching toy. No UE runtime, HISM, mesh analysis or telemetry. */
export function mount(host, { onExit = () => {}, onComplete = () => {}, reducedMotion } = {}) {
  const trackCase = PROJECTS.find(project => project.id === 'track-assembly');
  const budgetCase = PROJECTS.find(project => project.id === 'triangle-budget');
  const root = document.createElement('section');
  root.className = 'procedural-station';
  root.setAttribute('aria-label', '程序化搭建工坊');
  root.innerHTML = `
    <style>
      .procedural-station{--ps-ink:#242447;--ps-cream:#ffedcf;--ps-lav:#b3a0eb;--ps-teal:#a6ebe0;position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;background:#242447;color:var(--ps-cream);font-family:ui-rounded,"Avenir Next","PingFang SC",system-ui,sans-serif;overflow:auto;isolation:isolate}
      .procedural-station *{box-sizing:border-box}.procedural-station [hidden]{display:none!important}.procedural-station button,.procedural-station a,.procedural-station input{font:inherit}.procedural-station button{cursor:pointer}.procedural-station button:focus-visible,.procedural-station a:focus-visible,.procedural-station input:focus-visible,.procedural-station canvas:focus-visible{outline:3px solid var(--ps-teal);outline-offset:5px}.procedural-station button{color:inherit}.procedural-station button:disabled{opacity:.6;cursor:wait}
      .procedural-station-head{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:24px 32px 18px;border-bottom:1px solid #ffedcf20;flex-shrink:0}.procedural-station-brand{display:flex;align-items:center;gap:13px}.procedural-station-icon{display:grid;place-items:center;width:45px;height:45px;background:var(--ps-lav);color:var(--ps-ink);border-radius:15px;font-size:25px;transform:rotate(-6deg)}.procedural-station-kicker{font-size:10px;letter-spacing:2px;color:var(--ps-teal);font-weight:700}.procedural-station h1{margin:4px 0 0;font-size:22px;letter-spacing:.5px}.procedural-station-exit{border:1px solid #ffedcf45;background:transparent;border-radius:99px;padding:11px 17px;font-size:12px;white-space:nowrap}
      .procedural-station-layout{display:grid;grid-template-columns:minmax(0,1fr) 304px;gap:0;flex:1;min-height:0}.procedural-station-stage{position:relative;min-height:380px;overflow:hidden;background:radial-gradient(ellipse at 46% 45%,#36345a 0%,#242447 70%)}.procedural-station-canvas{width:100%;height:100%;display:block;touch-action:none;cursor:grab}.procedural-station-canvas:active{cursor:grabbing}.procedural-station-stage-label{position:absolute;top:24px;left:28px;pointer-events:none;font-size:10px;letter-spacing:1.8px;color:#ffedcf90}.procedural-station-status{position:absolute;left:28px;bottom:65px;font-size:12px;line-height:1.6;color:var(--ps-teal);pointer-events:none;max-width:calc(100% - 56px)}.procedural-station-view{position:absolute;left:24px;bottom:20px;display:flex;align-items:center;gap:6px}.procedural-station-view button{background:#242447d9;border:1px solid #ffedcf30;border-radius:9px;padding:7px 11px}.procedural-station-view span{font-size:10px;color:#ffedcf8a;margin-left:7px}.procedural-station-tag{position:absolute;right:22px;bottom:26px;font-size:10px;color:#ffedcf7a;letter-spacing:1px}.procedural-station-sidebar{padding:24px;background:#1e1e3d;overflow:auto;border-left:1px solid #ffedcf15;display:flex;flex-direction:column;gap:22px}.procedural-station-tabs{display:grid;grid-template-columns:1fr 1fr;gap:5px;padding:4px;background:#ffffff09;border-radius:12px}.procedural-station-tabs button{border:0;background:none;padding:10px 2px;border-radius:9px;font-size:12px;color:#ffedcfa6}.procedural-station-tabs button[aria-selected=true]{background:var(--ps-cream);color:var(--ps-ink);font-weight:750}.procedural-station-panel[hidden]{display:none}.procedural-station-title{font-size:18px;font-weight:750;margin:0 0 8px}.procedural-station-desc{margin:0;color:#ffedcf9c;font-size:12px;line-height:1.75}.procedural-station-modes{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:20px 0}.procedural-station-modes button,.procedural-station-presets button{border:1px solid #ffedcf25;background:transparent;border-radius:9px;padding:10px 6px;font-size:12px}.procedural-station-modes button[aria-pressed=true],.procedural-station-presets button[aria-pressed=true]{border-color:var(--ps-teal);background:#a6ebe012;color:var(--ps-teal)}.procedural-station-slider{display:block;margin:21px 0}.procedural-station-slider-row{display:flex;justify-content:space-between;align-items:center;font-size:12px;margin-bottom:11px}.procedural-station-slider output{color:var(--ps-teal);font-variant-numeric:tabular-nums}.procedural-station input[type=range]{display:block;width:100%;accent-color:var(--ps-lav);cursor:pointer;height:18px}.procedural-station-seed{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #ffedcf18;padding-top:16px;font-size:11px;color:#ffedcf91}.procedural-station-seed button{background:none;border:1px solid #ffedcf30;border-radius:7px;padding:7px 9px;font-size:11px}.procedural-station-build{display:block;width:100%;border:0;border-radius:11px;padding:14px 12px;color:var(--ps-ink)!important;background:var(--ps-teal);font-weight:750;margin-top:18px;box-shadow:0 4px 0 #70aaa7}.procedural-station-reset{display:block;margin:16px auto 0;padding:3px;background:none;border:0;font-size:11px;color:#ffedcf99!important;text-decoration:underline;text-underline-offset:4px}.procedural-station-note{font-size:10px;line-height:1.75;color:#ffedcf83;margin:0}.procedural-station-evidence{margin-top:auto;padding-top:19px;border-top:1px solid #ffedcf18}.procedural-station-evidence a{color:var(--ps-cream);display:block;font-size:12px;text-underline-offset:4px;margin-bottom:9px}.procedural-station-presets{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin:19px 0}.procedural-station-presets button{font-size:10px;line-height:1.7}.procedural-station-presets strong{display:block;font-size:14px}.procedural-station-budget-total{border:1px solid #b3a0eb40;background:#b3a0eb08;border-radius:13px;padding:17px;margin-top:18px}.procedural-station-budget-total strong{font-size:36px;display:block;letter-spacing:-1px;color:var(--ps-lav);font-variant-numeric:tabular-nums}.procedural-station-budget-total small{font-size:10px;color:#ffedcf94}.procedural-station-allocation{margin-top:15px;display:flex;height:9px;border-radius:9px;overflow:hidden}.procedural-station-allocation i:nth-child(1){width:50%;background:var(--ps-teal)}.procedural-station-allocation i:nth-child(2){width:30%;background:var(--ps-lav)}.procedural-station-allocation i:nth-child(3){width:20%;background:var(--ps-cream)}.procedural-station-allocation-text{font-size:10px;line-height:1.8;color:#ffedcfb0;margin:12px 0 0}.procedural-station-budget-caption{font-size:10px;line-height:1.7;margin-top:13px;color:#ffedcf88}
      @media(max-width:800px){.procedural-station-head{padding:17px 20px}.procedural-station h1{font-size:18px}.procedural-station-layout{grid-template-columns:minmax(0,1fr) 270px}.procedural-station-sidebar{padding:18px}.procedural-station-tag{display:none}.procedural-station-stage-label{left:20px}.procedural-station-view span{display:none}}
      @media(max-width:600px){.procedural-station-layout{display:flex;flex-direction:column;min-height:auto;flex:initial}.procedural-station-stage{height:43vh;min-height:285px;flex:none}.procedural-station-sidebar{overflow:visible;border-left:0;border-top:1px solid #ffedcf20;gap:18px;padding:20px}.procedural-station-head{padding:13px 16px}.procedural-station-icon{width:36px;height:36px;font-size:20px}.procedural-station h1{font-size:17px}.procedural-station-kicker{font-size:8px}.procedural-station-exit{padding:9px 12px;font-size:11px}.procedural-station-slider{margin:17px 0}.procedural-station-stage-label{top:18px;font-size:9px}.procedural-station-status{left:20px;bottom:62px;font-size:10px}.procedural-station-view{left:18px;bottom:17px}.procedural-station-evidence{padding-top:14px}.procedural-station-modes{margin:16px 0}.procedural-station-panel{max-width:100%}}
      @media(prefers-reduced-motion:reduce){.procedural-station *{scroll-behavior:auto!important}}
    </style>
    <header class="procedural-station-head"><div class="procedural-station-brand"><span class="procedural-station-icon" aria-hidden="true">▧</span><div><div class="procedural-station-kicker">STATION 04 / PROCEDURAL</div><h1>重复，也可以很好玩。</h1></div></div><button class="procedural-station-exit" data-action="exit">← 返回星图</button></header>
    <div class="procedural-station-layout">
      <div class="procedural-station-stage"><canvas class="procedural-station-canvas" tabindex="0" role="img" aria-label="可旋转的程序化模块预览。拖动或按左右方向键旋转；使用右侧参数调整几何。"></canvas><span class="procedural-station-stage-label">LIVE PLAYGROUND · 本地算法示意</span><div class="procedural-station-status" role="status" aria-live="polite">拖动转一转，再搭一座小小的世界。</div><div class="procedural-station-view"><button data-action="left" aria-label="向左旋转预览">↶</button><button data-action="right" aria-label="向右旋转预览">↷</button><button data-action="view" aria-label="重置预览视角">⌖</button><span>拖动旋转 · ← → 键也可以</span></div><span class="procedural-station-tag">A LITTLE WORLD, BUILT BY YOU</span></div>
      <aside class="procedural-station-sidebar">
        <div class="procedural-station-tabs" role="tablist" aria-label="选择工坊"><button role="tab" id="procedural-station-tab-build" aria-selected="true" aria-controls="procedural-station-panel-build" data-tab="build">模块工坊</button><button role="tab" id="procedural-station-tab-budget" aria-selected="false" aria-controls="procedural-station-panel-budget" data-tab="budget" tabindex="-1">面子果实</button></div>
        <div class="procedural-station-panel" role="tabpanel" id="procedural-station-panel-build" aria-labelledby="procedural-station-tab-build">
          <h2 class="procedural-station-title">给规则一点想象力</h2><p class="procedural-station-desc">同一组模块，沿路径生长。改动参数，看看低屋、高塔和拱门怎么重新排队。</p>
          <div class="procedural-station-modes" aria-label="搭建模式"><button data-mode="island" aria-pressed="true">模块岛屿</button><button data-mode="track" aria-pressed="false">环形赛道</button></div>
          <label class="procedural-station-slider"><span class="procedural-station-slider-row">模块数量 <output data-value="count">16 块</output></span><input type="range" min="6" max="28" value="16" step="1" data-param="count" aria-label="模块数量"></label>
          <label class="procedural-station-slider"><span class="procedural-station-slider-row">高低起伏 <output data-value="height">65%</output></span><input type="range" min="10" max="100" value="65" step="5" data-param="height" aria-label="高低起伏"></label>
          <label class="procedural-station-slider"><span class="procedural-station-slider-row">路径间距 <output data-value="spacing">65%</output></span><input type="range" min="25" max="100" value="65" step="5" data-param="spacing" aria-label="路径间距"></label>
          <div class="procedural-station-seed"><span>种子 <span data-value="seed">024</span> · 可重复布局</span><button data-action="seed">换个灵感 ↻</button></div>
          <button class="procedural-station-build" data-action="build">✦ 开始搭建</button><button class="procedural-station-reset" data-action="reset">恢复默认参数</button>
        </div>
        <div class="procedural-station-panel" role="tabpanel" id="procedural-station-panel-budget" aria-labelledby="procedural-station-tab-budget" hidden>
          <h2 class="procedural-station-title">把面数花在刀刃上</h2><p class="procedural-station-desc">鞋子案例中的三个已记录规划目标。选择预算，探索轮廓、细节与变形区域的取舍。</p>
          <div class="procedural-station-presets" aria-label="鞋子案例预算预设"><button data-budget="2050" aria-pressed="false">最低候选<strong>2,050</strong></button><button data-budget="3300" aria-pressed="true">平衡目标<strong>3,300</strong></button><button data-budget="4500" aria-pressed="false">高预算<strong>4,500</strong></button></div>
          <label class="procedural-station-slider"><span class="procedural-station-slider-row">探索目标 <output data-value="budget">3,300 tris</output></span><input type="range" min="2050" max="4500" value="3300" step="50" data-param="budget" aria-label="教育示意三角面预算目标"></label>
          <div class="procedural-station-budget-total"><small>规划目标 / 非实测面数</small><strong data-value="budget-total">3,300</strong><div class="procedural-station-allocation" aria-hidden="true"><i></i><i></i><i></i></div><p class="procedural-station-allocation-text" data-value="allocation">轮廓 1,650 · 细节 990 · 变形 660</p></div>
          <p class="procedural-station-budget-caption">分配采用本页教学规则 50% / 30% / 20%，不是原项目给出的区域比例。鞋子图形仅随目标呈现疏密，不显示真实拓扑。</p>
        </div>
        <div class="procedural-station-evidence"><a data-evidence="track" target="_blank" rel="noopener noreferrer">查看原始赛道工具案例 ↗</a><a data-evidence="budget" target="_blank" rel="noopener noreferrer" hidden>查看面子果实原始案例 ↗</a><p class="procedural-station-note" data-value="disclosure"></p></div>
      </aside>
    </div>`;
  host.append(root);
  const $ = selector => root.querySelector(selector);
  const $$ = selector => [...root.querySelectorAll(selector)];
  $('[data-evidence="track"]').href = trackCase.externalUrl;
  $('[data-evidence="budget"]').href = budgetCase.externalUrl;
  const canvas = $('canvas');
  const ctx = canvas.getContext('2d');
  const status = $('.procedural-station-status');
  const motionReduced = reducedMotion ?? window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const state = { tab: 'build', mode: 'island', count: 16, height: 65, spacing: 65, seed: 24, budget: 3300, angle: -.65, buildStart: 0, building: false, hasCompleted: false };
  const colors = { ink:'#242447', cream:'#ffedcf', creamSide:'#d6c7b5', creamDark:'#b0a49f', lavender:'#b3a0eb', lavenderSide:'#8b7ab6', lavenderDark:'#6d638f', teal:'#a6ebe0' };
  let width = 0, height = 0, scale = 1, frame = 0, alive = true, dirty = true, modules = [], faces = [], drag = null;
  const listeners = [];
  const listen = (el, event, fn, options) => { el.addEventListener(event, fn, options); listeners.push(() => el.removeEventListener(event, fn, options)); };
  const random = seed => { let n = seed | 0; return () => { n = Math.imul(1664525,n)+1013904223|0; return (n>>>0)/4294967296; }; };
  const format = value => value.toLocaleString('en-US');
  const announce = message => { status.textContent = message; };
  function regenerate() {
    const rng = random(state.seed); const spread = .72 + state.spacing / 120;
    modules = Array.from({length:state.count}, (_, i) => {
      const t = i / state.count * Math.PI * 2;
      const radius = state.mode === 'track' ? 4.05 : 2.7 + Math.sin(t*3+state.seed*.1)*.5;
      const x = Math.cos(t) * radius * spread;
      const z = Math.sin(t) * radius * .7 * spread;
      const type = i % 7 === 2 ? 'arch' : rng() > .58 ? 'tower' : 'house';
      return {x, z, type, h:(type==='tower'?1.15: .45)+rng()*state.height/52, w:.6+rng()*.17, hue:i%3===0?'lavender':'cream', spin:rng()};
    });
    dirty = true;
  }
  function updateDisclosure() {
    $('[data-value="disclosure"]').textContent = state.tab === 'build'
      ? '独立的浏览器简化算法，未运行 Unreal / HISM，也未测量性能收益。原项目为编辑器内 Spline + HISM 搭建工具。'
      : '2,050 / 3,300 / 4,500 来自已记录鞋子案例，是特定条件下的预算建议；不是导出网格面数、减面结果或设备性能。';
    $('[data-evidence="track"]').hidden = state.tab !== 'build';
    $('[data-evidence="budget"]').hidden = state.tab !== 'budget';
  }
  function updateBudget() {
    const v = state.budget;
    $('[data-value="budget"]').textContent = `${format(v)} tris`;
    $('[data-value="budget-total"]').textContent = format(v);
    $('[data-value="allocation"]').textContent = `轮廓 ${format(Math.round(v*.5))} · 细节 ${format(Math.round(v*.3))} · 变形 ${format(Math.round(v*.2))}`;
    $('[data-param="budget"]').value = String(v);
    $$('[data-budget]').forEach(button => button.setAttribute('aria-pressed', Number(button.dataset.budget) === v ? 'true' : 'false'));
    dirty = true;
  }
  function selectTab(tab) {
    state.tab = tab;
    $('.procedural-station-view').hidden = tab !== 'build';
    canvas.style.cursor = tab === 'build' ? '' : 'default';
    $$('[data-tab]').forEach(button => { const selected = button.dataset.tab === tab; button.setAttribute('aria-selected', String(selected)); button.tabIndex = selected ? 0 : -1; });
    $('#procedural-station-panel-build').hidden = tab !== 'build';
    $('#procedural-station-panel-budget').hidden = tab !== 'budget';
    canvas.setAttribute('aria-label', tab === 'build' ? '可旋转的程序化模块预览。拖动或按左右方向键旋转；使用参数调整几何。' : '鞋子预算教育示意。三角形图案的疏密随目标变化，不代表实际拓扑或实测面数。');
    updateDisclosure();
    announce(tab === 'build' ? '拖动转一转，再搭一座小小的世界。' : '记录中的鞋子案例 · 图案为教学示意');
    dirty = true;
  }
  function project(x, y, z) {
    const c=Math.cos(state.angle), s=Math.sin(state.angle);
    const rx=x*c-z*s, rz=x*s+z*c;
    return [width*.5+rx*scale, height*.51+rz*scale*.45-y*scale*.91, rz];
  }
  function polygon(points, fill, stroke='#242447', line=1.3) {
    ctx.beginPath(); points.forEach((point,index)=>index?ctx.lineTo(point[0],point[1]):ctx.moveTo(point[0],point[1])); ctx.closePath(); ctx.fillStyle=fill; ctx.fill();
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=line;ctx.lineJoin='round';ctx.stroke();}
  }
  function face(points, fill, outline='#242447', layer=0) {
    const projected=points.map(p=>project(...p));
    const depth=projected.reduce((sum,p)=>sum+p[2],0)/points.length;
    faces.push({points:projected,fill,outline,depth,layer});
  }
  function box(x,z,y,w,d,h,base='cream') {
    const a=[x-w/2,y,z-d/2],b=[x+w/2,y,z-d/2],c=[x+w/2,y,z+d/2],e=[x-w/2,y,z+d/2];
    const A=[a[0],y+h,a[2]],B=[b[0],y+h,b[2]],C=[c[0],y+h,c[2]],E=[e[0],y+h,e[2]];
    const pal=base==='lavender'?[colors.lavender,colors.lavenderSide,colors.lavenderDark]:base==='teal'?['#a6ebe0','#7ab8b3','#609894']:base==='base'?['#aaa0be','#696380','#4e4b6c']:[colors.cream,colors.creamSide,colors.creamDark];
    const cA=Math.cos(state.angle),sA=Math.sin(state.angle);
    if(cA>0)face([e,c,C,E],pal[1]);else face([a,b,B,A],pal[2]);
    if(sA>0)face([b,c,C,B],pal[2]);else face([a,e,E,A],pal[1]);
    face([A,B,C,E],pal[0]);
  }
  function drawStars() {
    const rng=random(447);ctx.fillStyle='#ffedcf';
    for(let i=0;i<46;i++){const x=rng()*width,y=rng()*height,r=rng();ctx.globalAlpha=.12+r*.3;ctx.beginPath();ctx.arc(x,y,r>.88?1.8:.85,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;
    // A paper moon tucked away in the corner.
    ctx.fillStyle='#b3a0eb';ctx.globalAlpha=.35;ctx.beginPath();ctx.arc(width*.83,height*.2,17,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
  }
  function drawScene(now) {
    faces=[];
    const spread=.72+state.spacing/120;
    const elapsed=state.building?(now-state.buildStart):9999;
    // The platform ring is tessellated into honest local geometry.
    if(state.mode==='track') {
      const segments=64,outer=4.67*spread,inner=3.42*spread;
      for(let i=0;i<segments;i++) {
        const a=i/segments*Math.PI*2,b=(i+1)/segments*Math.PI*2;
        const v=(r,t,y)=>[Math.cos(t)*r,y,Math.sin(t)*r*.7];
        face([v(outer,a,-.25),v(outer,b,-.25),v(outer,b,0),v(outer,a,0)],'#6d638f');
        face([v(inner,a,0),v(inner,b,0),v(outer,b,0),v(outer,a,0)],i%2?'#8b7ab6':'#9e8dcc');
        if(i%4===0)face([v(3.96*spread,a,.012),v(3.96*spread,a+.03,.012),v(4.1*spread,a+.03,.012),v(4.1*spread,a,.012)],colors.cream,null);
      }
    } else {
      // Compact floating stepping stones, each shared by one module.
      modules.forEach(m=>box(m.x,m.z,-.46,1.12,1.08,.38,'base'));
      box(0,0,-.7,2.75,2.3,.57,'base');
      box(0,0,-.13,2.55,2.1,.13,'teal');
      box(-.36,.12,0,.72,.7,.72,'cream');
      box(.42,-.23,0,.55,.6,1.45,'lavender');
      box(.42,-.23,1.45,.64,.69,.16,'cream');
      // Floating central signpost.
      box(-.4,.15,.72,.1,.1,.65,'lavender');
      box(-.12,.15,1.13,.58,.09,.3,'teal');
    }
    modules.forEach((m,i)=>{
      const delay=i*34;
      const progress=Math.max(0,Math.min(1,(elapsed-delay)/480));
      if(progress<=0)return;
      const eased=1-Math.pow(1-progress,3);
      const y=(1-eased)*3.4;
      const h=m.h;
      if(m.type==='arch') {
        const w=m.w*1.33;
        box(m.x-w*.37,m.z,y,.2,.55,h*.73,m.hue);
        box(m.x+w*.37,m.z,y,.2,.55,h*.73,m.hue);
        box(m.x,m.z,y+h*.73,w,.57,.23,m.hue);
        box(m.x,m.z,y+h*.96,w+.12,.66,.09,'cream');
      } else {
        box(m.x,m.z,y,m.w,m.w,h,m.hue);
        box(m.x,m.z,y+h,m.w+.14,m.w+.14,.12,m.type==='tower'?'teal':m.hue==='cream'?'lavender':'cream');
        if(m.type==='tower')box(m.x,m.z,y+h+.12,.09,.09,.32,'cream');
        // A tiny entrance is a geometric inset-looking rectangle on the forward wall.
        if(Math.cos(state.angle)>0)face([[m.x-.11,y+.04,m.z+m.w/2+.006],[m.x+.11,y+.04,m.z+m.w/2+.006],[m.x+.11,y+.43,m.z+m.w/2+.006],[m.x-.11,y+.43,m.z+m.w/2+.006]],colors.ink,null);
      }
    });
    // Painter's order approximates opaque isometric geometry; no backend involved.
    faces.sort((a,b)=>a.depth-b.depth || a.layer-b.layer);
    for(const f of faces)polygon(f.points,f.fill,f.outline,Math.max(.7,scale/48));
    if(state.building&&elapsed>state.count*34+480){state.building=false;$('[data-action="build"]').disabled=false;$('[data-action="build"]').textContent='✦ 再搭建一次';announce(`${state.count} 个模块就位！相同种子 + 参数 = 相同布局。`);if(!state.hasCompleted){state.hasCompleted=true;onComplete();}}
  }
  function drawBudget() {
    const cx=width*.5,cy=height*.52,size=Math.min(width/610,height/430);
    ctx.save();ctx.translate(cx,cy);ctx.scale(size,size);
    // Flat illustration of a boot: density is symbolic, not a mesh count.
    ctx.fillStyle='#181830';ctx.beginPath();ctx.ellipse(0,121,190,31,0,0,Math.PI*2);ctx.fill();
    polygon([[-195,100],[-34,150],[199,71],[38,20]],'#79708f','#242447',2);
    polygon([[-195,100],[-34,150],[-34,164],[-195,114]],'#4f496c','#242447',2);
    polygon([[-34,150],[199,71],[199,85],[-34,164]],'#5f567e','#242447',2);
    const boot=[[-104,-113],[-20,-129],[17,-105],[20,-13],[55,17],[115,25],[151,50],[144,82],[-83,94],[-119,72],[-110,13]];
    polygon(boot,colors.cream,colors.ink,3);
    polygon([[-104,-113],[-20,-129],[17,-105],[-68,-86]],colors.lavender,colors.ink,2);
    polygon([[-68,-86],[17,-105],[20,-13],[55,17],[115,25],[151,50],[66,61],[-23,22]],'#e4d1b7',colors.ink,2);
    polygon([[-119,72],[-83,94],[144,82],[151,63],[-81,74],[-116,52]],colors.lavender,colors.ink,2);
    ctx.save();ctx.beginPath();boot.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.clip();
    const divisions=state.budget<=2300?4:state.budget>=4150?9:6;
    ctx.lineWidth=1;ctx.strokeStyle='#76698f';ctx.globalAlpha=.6;
    for(let i=-7;i<=12;i++){ctx.beginPath();ctx.moveTo(-140+i*260/divisions,-145);ctx.lineTo(-40+i*260/divisions,112);ctx.stroke();ctx.beginPath();ctx.moveTo(-140,-135+i*240/divisions);ctx.lineTo(165,-70+i*240/divisions);ctx.stroke();}
    ctx.restore();
    for(let i=0;i<4;i++){const y=-70+i*20;ctx.strokeStyle=colors.ink;ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-30,y);ctx.lineTo(6,y-6);ctx.stroke();}
    ctx.fillStyle=colors.teal;ctx.beginPath();ctx.arc(-76,-28,12,0,Math.PI*2);ctx.fill();ctx.strokeStyle=colors.ink;ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle=colors.cream;ctx.font='600 12px system-ui';ctx.textAlign='center';ctx.fillText('BOOT STUDY / 记录案例的预算想象',0,-166);
    ctx.fillStyle=colors.teal;ctx.font='12px system-ui';ctx.fillText(`${format(state.budget)} TRIANGLES · 目标值`,0,198);
    ctx.restore();
  }
  function draw(now) {
    if(!alive)return;
    if(dirty||state.building){ctx.clearRect(0,0,width,height);drawStars();if(state.tab==='build')drawScene(now);else {drawBudget();if(state.building&&now-state.buildStart>state.count*34+480){state.building=false;$('[data-action="build"]').disabled=false;$('[data-action="build"]').textContent='✦ 再搭建一次';if(!state.hasCompleted){state.hasCompleted=true;onComplete();}}}dirty=false;}
    frame=requestAnimationFrame(draw);
  }
  function resize() {
    const bounds=canvas.getBoundingClientRect();width=bounds.width;height=bounds.height;
    const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);
    scale=Math.min(width/15,height/10.5);dirty=true;
  }
  function reset() {
    Object.assign(state,{mode:'island',count:16,height:65,spacing:65,seed:24,angle:-.65,building:false});
    ['count','height','spacing'].forEach(param=>{$(`[data-param="${param}"]`).value=state[param];$(`[data-value="${param}"]`).textContent=`${state[param]}${param==='count'?' 块':'%'}`;});
    $('[data-value="seed"]').textContent='024';$$('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===state.mode)));$('[data-action="build"]').disabled=false;$('[data-action="build"]').textContent='✦ 开始搭建';regenerate();announce('已恢复默认参数。种子 024，等待你的下一次搭建。');
  }
  listen(root,'click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(button.dataset.tab){selectTab(button.dataset.tab);return;}
    if(button.dataset.mode){state.mode=button.dataset.mode;$$('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));regenerate();announce(state.mode==='track'?'沿闭合路径放置模块。试试增加数量和间距。':'低屋、高塔、拱门：一组模块组成漂浮岛屿。');return;}
    if(button.dataset.budget){state.budget=Number(button.dataset.budget);updateBudget();announce(`已选择 ${format(state.budget)} 三角面的规划目标，非实测面数。`);return;}
    switch(button.dataset.action){
      case 'exit':onExit();break;
      case 'left':state.angle-=Math.PI/8;dirty=true;break;
      case 'right':state.angle+=Math.PI/8;dirty=true;break;
      case 'view':state.angle=-.65;dirty=true;break;
      case 'seed':state.seed=(state.seed+17)%1000;$('[data-value="seed"]').textContent=String(state.seed).padStart(3,'0');regenerate();announce(`种子 ${String(state.seed).padStart(3,'0')}：一份新的、可重复的布局。`);break;
      case 'reset':reset();break;
      case 'build':state.building=true;state.buildStart=performance.now()-(motionReduced?state.count*34+481:0);button.disabled=true;button.textContent='模块就位中…';announce('搭建中：沿路径依次放置模块。');dirty=true;break;
    }
  });
  listen(root,'input',event=>{const param=event.target.dataset.param;if(!param)return;state[param]=Number(event.target.value);if(param==='budget'){updateBudget();return;}$(`[data-value="${param}"]`).textContent=`${state[param]}${param==='count'?' 块':'%'}`;regenerate();});
  listen($('.procedural-station-tabs'),'keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const tab=event.key==='Home'?'build':event.key==='End'?'budget':state.tab==='build'?'budget':'build';selectTab(tab);$(`[data-tab="${tab}"]`).focus();});
  listen(canvas,'pointerdown',event=>{if(state.tab!=='build')return;drag={x:event.clientX,angle:state.angle,pointer:event.pointerId};canvas.setPointerCapture(event.pointerId);});
  listen(canvas,'pointermove',event=>{if(!drag||drag.pointer!==event.pointerId)return;state.angle=drag.angle+(event.clientX-drag.x)*.009;dirty=true;});
  const endDrag=()=>{drag=null;};listen(canvas,'pointerup',endDrag);listen(canvas,'pointercancel',endDrag);listen(canvas,'lostpointercapture',endDrag);
  listen(canvas,'keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();state.angle+=(event.key==='ArrowLeft'?-.15:.15);dirty=true;}if(event.key==='Home'){event.preventDefault();state.angle=-.65;dirty=true;}});
  const observer=new ResizeObserver(resize);observer.observe(canvas);regenerate();updateDisclosure();resize();frame=requestAnimationFrame(draw);
  return () => { alive=false;cancelAnimationFrame(frame);observer.disconnect();listeners.forEach(remove=>remove());root.remove(); };
}
