import { PROJECTS } from '../projects-data.js';

let archiveInstance = 0;

/** Local evidence inspection only: no model inference, reconstruction or production tools run here. */
export function mount(host, { onExit = () => {}, onComplete = () => {}, reducedMotion } = {}) {
  const id = `archive-${++archiveInstance}`;
  const projects = Object.fromEntries(['asset-pipeline', 'worldsculpt', 'ai-pilgrim'].map(key => [key, PROJECTS.find(project => project.id === key)]));
  const root = document.createElement('section');
  root.className = 'archive-station';
  root.setAttribute('aria-label', '星际档案观测台');
  const reduced = typeof reducedMotion === 'boolean' ? reducedMotion : Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  if (reduced) root.classList.add('archive-station-reduced');
  const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
  const asset = path => new URL(`../${path.replace(/^\.\//, '')}`, import.meta.url).href;
  const icon = (kind, className = '') => {
    const shapes = {
      concept: '<path d="M6 20 19 7l5 5-13 13-7 2 2-7Z"/><path d="m17 9 5 5M6 20l5 5M7 7v5M4.5 9.5h5M25 20v6M22 23h6"/>',
      asset: '<path d="m16 3 12 7v13l-12 7L4 23V10L16 3Z"/><path d="m4 10 12 7 12-7M16 17v13M10 6.5l12 7V20"/>',
      parts: '<path d="m5 7 5-3 5 3-5 3-5-3Zm0 0v6l5 3 5-3V7M10 10v6M19 18l5-3 5 3-5 3-5-3Zm0 0v6l5 3 5-3v-6M24 21v6M4 23h9M9 19l4 4-4 4M21 5v6M18 8h6"/>',
      scene: '<path d="M3 26h26L20 10l-6 9-4-5-7 12Z"/><circle cx="8" cy="7" r="3"/><path d="m20 10 3 9-4-2-3 3"/>',
      terminal: '<rect x="3" y="4" width="26" height="19" rx="4"/><path d="M10 29h12M16 23v6m-8-18 4 3-4 3m7 0h7"/>',
      archive: '<path d="M4 12h24v15H4zM2 5h28v7H2zM12 18h8M7 2v3M25 2v3"/>',
      lens: '<circle cx="13" cy="13" r="9"/><path d="m20 20 9 9M9 13h8M13 9v8"/>',
    };
    return `<svg class="${className}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[kind] || shapes.archive}</svg>`;
  };
  if (Object.values(projects).some(project => !project)) {
    root.innerHTML = '<p>档案资料暂时无法读取。请返回星系后再试。</p><button type="button">返回星系</button>';
    root.querySelector('button').addEventListener('click', onExit);
    host.append(root);
    return () => root.remove();
  }
  const pipeline = projects['asset-pipeline'];
  const sculpt = projects.worldsculpt;
  const pilgrim = projects['ai-pilgrim'];
  const stages = [
    { title: '概念', en: 'CONCEPT', icon: 'concept', note: '先确定视觉语言。这里展示公开的角色与飞船概念系列。' },
    { title: '生成候选', en: 'CANDIDATE', icon: 'asset', note: '生成结果是待检查的候选。观察薄结构与部件关系，继续人工清理。' },
    { title: 'Blender 检查', en: 'BREAKDOWN', icon: 'parts', note: '拆分组件，检查与组装。彩色部件图记录了这一步的公开成果。' },
    { title: 'Unreal 整合', en: 'INTEGRATION', icon: 'scene', note: '将资产放入实时环境，观察整体构图、尺度与材质的配合。' },
  ];
  const pilgrimStages = [
    { title: '概念设定', en: 'CONCEPT', icon: 'concept', record: pilgrim.gallery[0], focus: 'visual', note: '阅读角色与机械的共同造型语言。此图也是资产管线使用的概念系列。' },
    { title: '机械资产', en: 'ASSET', icon: 'asset', record: pipeline.gallery[1], focus: 'production', note: '观察同系列的生成资产候选。这里复用资产管线的公开记录。' },
    { title: '场景整合', en: 'SCENE', icon: 'scene', record: pipeline.gallery[3], focus: 'production', note: '观察同系列在 Unreal 场景里的视觉整合。这里复用资产管线的公开记录。' },
    { title: '档案终端', en: 'TERMINAL', icon: 'terminal', record: pilgrim.gallery[1], focus: 'interaction', note: '这是已公开的 AI 朝圣者档案终端截图。本观测台不连接实时对话模型。' },
  ];
  const mediaFrame = (name, record, extra = '') => `<div class="archive-station-display ${extra}" data-media="${name}"><img data-main-image="${name}" src="${escape(asset(record.src))}" alt="${escape(record.captionZh)}" draggable="false"><div class="archive-station-image-error" hidden><span aria-hidden="true">◌</span><p>这张记录暂时没有载入。</p><button type="button" data-retry="${name}">重新载入图片</button><small>仍可阅读图注与下方公开来源。</small></div></div>`;
  const stageButtons = (name, items) => items.map((item, index) => `<button type="button" class="archive-station-stage" data-${name}-stage="${index}" aria-pressed="${index === 0}"><span class="archive-station-stage-number">0${index + 1}</span>${icon(item.icon)}<strong>${escape(item.title)}</strong><small>${item.en}</small><span class="archive-station-stage-dot" aria-hidden="true"></span></button>`).join('');
  root.innerHTML = `
    <style>
      .archive-station{--ar-ink:#242447;--ar-cream:#ffedcf;--ar-mint:#a6ebe0;--ar-coral:#efa6a0;position:absolute;inset:0;z-index:4;overflow:auto;isolation:isolate;color:var(--ar-cream);background:radial-gradient(ellipse at 32% 38%,#414663 0,#2e3151 35%,#242447 76%);font:14px/1.55 "Trebuchet MS","PingFang SC","Microsoft YaHei",sans-serif}
      .archive-station *{box-sizing:border-box}.archive-station [hidden]{display:none!important}.archive-station button,.archive-station input,.archive-station a{font:inherit;-webkit-tap-highlight-color:transparent}.archive-station button{cursor:pointer}.archive-station button:disabled{cursor:default;opacity:.45}.archive-station button:focus-visible,.archive-station a:focus-visible,.archive-station input:focus-visible,.archive-station summary:focus-visible{outline:3px solid var(--ar-mint);outline-offset:4px}.archive-station button{border:0}.archive-station a{color:var(--ar-mint);text-underline-offset:4px}.archive-station svg{display:block;width:30px;height:30px;flex-shrink:0}.archive-station p{margin:0}.archive-station .archive-station-shell{max-width:1540px;padding:25px 40px 24px;margin:0 auto}.archive-station .archive-station-top{display:flex;align-items:center;justify-content:space-between;gap:14px}.archive-station .archive-station-brand{display:flex;align-items:center;gap:12px;font-size:11px;letter-spacing:.13em}.archive-station .archive-station-brand>span{display:grid;place-items:center;width:40px;height:40px;border:1px solid #ffedcf35;border-radius:14px;color:var(--ar-mint)}.archive-station .archive-station-brand svg{width:24px;height:24px}.archive-station .archive-station-exit{background:transparent;border:1px solid #ffedcf45;color:var(--ar-cream);border-radius:24px;padding:9px 18px;font-size:12px}.archive-station .archive-station-exit:hover{background:#ffedcf12}.archive-station .archive-station-heading{margin:24px 0 20px;display:flex;justify-content:space-between;align-items:flex-end;gap:20px}.archive-station .archive-station-eyebrow{font-size:10px;letter-spacing:.15em;color:var(--ar-coral);font-weight:700;margin-bottom:5px}.archive-station h1{font-size:clamp(29px,3.7vw,48px);letter-spacing:-.04em;line-height:1.2;margin:0}.archive-station h1 span{color:var(--ar-mint)}.archive-station .archive-station-heading-note{max-width:325px;color:#ffedcf91;font-size:12px}.archive-station .archive-station-tabs{display:flex;border-bottom:1px solid #ffedcf20;gap:7px;margin-bottom:22px}.archive-station .archive-station-tab{position:relative;display:flex;align-items:center;gap:8px;color:#ffedcf84;background:transparent;padding:12px 18px 15px;font-size:12px;border-radius:14px 14px 0 0}.archive-station .archive-station-tab svg{width:19px;height:19px}.archive-station .archive-station-tab[aria-selected="true"]{color:var(--ar-mint);background:#a6ebe00c}.archive-station .archive-station-tab[aria-selected="true"]:after{position:absolute;content:"";bottom:-1px;left:15px;right:15px;height:3px;background:var(--ar-mint);border-radius:3px}.archive-station .archive-station-check{width:15px;color:var(--ar-mint);font-size:12px}.archive-station .archive-station-grid{display:grid;grid-template-columns:minmax(0,1fr) 330px;align-items:start;gap:32px}.archive-station .archive-station-desk{min-width:0;position:relative;padding:0 4px 13px}.archive-station .archive-station-desk-top{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:0 4px 11px;color:#ffedcf82;font-size:10px;letter-spacing:.08em}.archive-station .archive-station-lamp{color:var(--ar-mint);display:inline-flex;align-items:center;gap:7px}.archive-station .archive-station-lamp:before{content:"";height:6px;width:6px;border-radius:50%;background:var(--ar-mint);box-shadow:0 0 12px #a6ebe055}.archive-station .archive-station-instrument{position:relative;padding:16px 16px 11px;background:#899eaa;border:2px solid #b8c8cb;border-radius:28px;box-shadow:0 8px 0 #18203b,0 19px 35px #11132930;isolation:isolate}.archive-station .archive-station-instrument:before,.archive-station .archive-station-instrument:after{content:"";position:absolute;top:7px;width:5px;height:5px;border:1px solid #2424477a;background:#c8d3ce;border-radius:50%}.archive-station .archive-station-instrument:before{left:12px}.archive-station .archive-station-instrument:after{right:12px}.archive-station .archive-station-display{position:relative;aspect-ratio:1.83;overflow:hidden;border:3px solid #30384a;border-radius:15px;background:#11151f;box-shadow:inset 0 0 0 1px #ffffff1a}.archive-station .archive-station-display>img{height:100%;width:100%;object-fit:contain;display:block}.archive-station .archive-station-instrument-bar{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 4px 0;color:var(--ar-ink);font-size:10px;min-height:29px;font-weight:bold;letter-spacing:.07em}.archive-station .archive-station-knobs{display:flex;align-items:center;gap:5px}.archive-station .archive-station-knobs i{height:5px;width:19px;border-radius:4px;background:#303d53}.archive-station .archive-station-knobs b{height:16px;width:16px;margin-left:5px;border:3px solid #334057;border-radius:50%;background:var(--ar-cream)}.archive-station .archive-station-caption{font-size:11px;color:#ffedcfb0;min-height:39px;padding:17px 4px 6px}.archive-station .archive-station-caption-en{display:block;font-size:9px;color:#ffedcf6c;margin-top:2px;line-height:1.4}.archive-station .archive-station-stage-strip{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin-top:8px}.archive-station .archive-station-stage-strip:before{position:absolute;content:"";top:36px;left:10%;right:10%;height:1px;background:#a6ebe030}.archive-station .archive-station-stage{position:relative;display:flex;flex-direction:column;align-items:center;background:#2e3352;color:#ffedcf85;border:1px solid #ffedcf19;border-radius:15px;padding:14px 5px 10px;gap:5px;transition:transform .18s,border-color .18s,background .18s}.archive-station .archive-station-stage:hover{transform:translateY(-3px);border-color:#a6ebe079}.archive-station .archive-station-stage[aria-pressed="true"]{color:var(--ar-ink);background:var(--ar-mint);border-color:var(--ar-mint)}.archive-station .archive-station-stage strong{font-size:11px;white-space:nowrap}.archive-station .archive-station-stage small{font-size:8px;letter-spacing:.07em;opacity:.65}.archive-station .archive-station-stage svg{width:30px;height:30px;margin:1px 0 3px}.archive-station .archive-station-stage-number{position:absolute;top:6px;left:8px;font-size:8px;opacity:.55}.archive-station .archive-station-stage-dot{position:absolute;top:9px;right:8px;width:4px;height:4px;border-radius:50%;background:transparent}.archive-station .archive-station-stage.is-viewed .archive-station-stage-dot{background:var(--ar-coral)}.archive-station .archive-station-stage.is-focus{box-shadow:0 0 0 2px #efa6a096}.archive-station .archive-station-scrub{display:grid;grid-template-columns:auto minmax(30px,1fr) auto;align-items:center;gap:12px;color:#ffedcf97;font-size:10px;margin:17px 5px 0}.archive-station .archive-station-scrub input{width:100%;min-width:0;accent-color:var(--ar-mint);cursor:ew-resize;height:24px;margin:0}.archive-station .archive-station-scrub output{color:var(--ar-mint);font-variant-numeric:tabular-nums;min-width:26px}.archive-station .archive-station-notebook{position:relative;border-radius:23px;background:var(--ar-cream);color:var(--ar-ink);padding:24px 23px 22px;box-shadow:0 12px 35px #1413292a;margin-top:2px}.archive-station .archive-station-notebook:before{content:"";position:absolute;width:42px;height:13px;left:calc(50% - 21px);top:-5px;border:2px solid #8e9da2;border-radius:6px;background:#bdc8c5}.archive-station .archive-station-notebook h2{margin:0 0 8px;font-size:21px;line-height:1.35;letter-spacing:-.035em}.archive-station .archive-station-notebook .archive-station-kicker{font-size:9px;font-weight:bold;letter-spacing:.13em;opacity:.6;margin-bottom:9px}.archive-station .archive-station-note{font-size:11px;color:#242447ac;line-height:1.65;margin:8px 0 15px}.archive-station .archive-station-rule{height:1px;background:#24244719;margin:17px 0}.archive-station .archive-station-mini-title{font-size:12px;font-weight:bold;display:flex;justify-content:space-between;gap:8px;margin-bottom:9px}.archive-station .archive-station-mini-title small{font-size:9px;font-weight:normal;opacity:.65}.archive-station .archive-station-order-slots{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0}.archive-station .archive-station-order-slot{height:51px;border:1px dashed #24244739;border-radius:9px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:10px;color:#24244765;gap:1px}.archive-station .archive-station-order-slot svg{width:23px;height:23px}.archive-station .archive-station-order-slot span{font-size:8px;white-space:nowrap}.archive-station .archive-station-order-slot.is-filled{background:#24244709;border-style:solid;color:var(--ar-ink)}.archive-station .archive-station-order-slot.is-correct{background:#a6ebe090;border-color:#52938d}.archive-station .archive-station-order-slot.is-wrong{background:#efa6a045;border-color:#b76568}.archive-station .archive-station-order-pool{display:grid;grid-template-columns:1fr 1fr;gap:6px}.archive-station .archive-station-order-pool button{border:1px solid #24244722;border-radius:8px;background:transparent;color:var(--ar-ink);padding:8px 4px;font-size:10px}.archive-station .archive-station-order-pool button:disabled{opacity:.32;background:#2424470d}.archive-station .archive-station-order-actions{display:flex;gap:7px;margin:9px 0}.archive-station .archive-station-small-button{border:1px solid #24244730;background:transparent;color:var(--ar-ink);border-radius:8px;padding:7px 11px;font-size:10px}.archive-station .archive-station-small-button[data-action="check-order"]{background:var(--ar-ink);color:var(--ar-cream);flex:1}.archive-station .archive-station-feedback{font-size:10px;color:#242447aa;min-height:31px;margin:8px 0 0}.archive-station .archive-station-complete{width:100%;background:var(--ar-ink);color:var(--ar-cream);font-size:12px;font-weight:bold;border-radius:11px;padding:12px 8px;margin-top:15px}.archive-station .archive-station-complete.is-complete{background:#3f7977;color:#fff7e7;opacity:1}.archive-station .archive-station-progress{font-size:9px;text-align:center;color:#2424477a;margin-top:7px}.archive-station .archive-station-desktop-note{font-size:10px;display:flex;align-items:flex-start;gap:8px;color:#ffedcf82;margin:15px 3px 0}.archive-station .archive-station-desktop-note svg{width:19px;height:19px;color:var(--ar-coral)}.archive-station .archive-station-compare .archive-station-repaired{position:absolute;inset:0;z-index:0}.archive-station .archive-station-compare .archive-station-fragmented{position:absolute;inset:0;z-index:1;clip-path:inset(0 50% 0 0)}.archive-station .archive-station-compare>img{object-fit:contain}.archive-station .archive-station-wipe-line{position:absolute;left:50%;inset-block:0;width:2px;background:var(--ar-mint);z-index:2;pointer-events:none}.archive-station .archive-station-wipe-line:after{content:"↔";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);border:2px solid var(--ar-mint);background:var(--ar-ink);color:var(--ar-mint);border-radius:50%;width:30px;height:30px;display:grid;place-items:center;font-size:13px}.archive-station .archive-station-wipe-label{position:absolute;top:12px;z-index:3;font-size:9px;border-radius:6px;background:#242447d9;color:var(--ar-cream);padding:5px 8px;pointer-events:none}.archive-station .archive-station-wipe-label:first-of-type{left:10px}.archive-station .archive-station-wipe-label:last-of-type{right:10px;color:var(--ar-mint)}.archive-station .archive-station-compare{touch-action:pan-y;cursor:ew-resize}.archive-station .archive-station-record-captions{display:grid;grid-template-columns:1fr 1fr;gap:15px;padding:15px 4px 0;font-size:10px;color:#ffedcf9f}.archive-station .archive-station-record-captions strong{display:block;font-size:10px;color:var(--ar-cream);margin-bottom:3px}.archive-station .archive-station-meter{margin:15px 0 10px}.archive-station .archive-station-meter strong{font-size:32px;line-height:1;color:#326b68;font-variant-numeric:tabular-nums}.archive-station .archive-station-meter strong small{font-size:14px}.archive-station .archive-station-meter>span{display:block;font-size:10px;margin-top:6px;color:#242447ad}.archive-station .archive-station-meter-line{height:5px;border-radius:5px;background:#2424471d;margin-top:9px;overflow:hidden}.archive-station .archive-station-meter-line:after{content:"";display:block;height:100%;width:99.471%;background:#5d9991}.archive-station .archive-station-metric-note{font-size:10px;font-weight:bold;color:#995753}.archive-station .archive-station-quiz{display:flex;flex-direction:column;gap:7px}.archive-station .archive-station-quiz button{background:transparent;color:var(--ar-ink);border:1px solid #24244725;border-radius:9px;padding:9px 10px;font-size:11px;text-align:left}.archive-station .archive-station-quiz button[aria-pressed="true"]{background:#efa6a040;border-color:#b56c67}.archive-station .archive-station-quiz button.is-correct{background:#a6ebe080;border-color:#50827c}.archive-station .archive-station-focuses{display:flex;gap:5px;flex-wrap:wrap;margin:11px 0}.archive-station .archive-station-focuses button{background:transparent;border:1px solid #24244729;color:var(--ar-ink);padding:7px 9px;border-radius:20px;font-size:10px}.archive-station .archive-station-focuses button[aria-pressed="true"]{background:var(--ar-ink);color:var(--ar-cream)}.archive-station .archive-station-route{position:relative;display:flex;align-items:center;justify-content:space-between;margin:20px 0 15px;padding:0 7px}.archive-station .archive-station-route:before{content:"";position:absolute;top:18px;left:12%;right:12%;height:1px;background:#24244733}.archive-station .archive-station-route-item{position:relative;display:flex;flex-direction:column;align-items:center;font-size:9px;gap:7px;color:#24244771}.archive-station .archive-station-route-item svg{width:38px;height:38px;background:var(--ar-cream);padding:7px;border:1px solid #24244732;border-radius:50%}.archive-station .archive-station-route-item.is-focus{color:var(--ar-ink)}.archive-station .archive-station-route-item.is-focus svg{background:var(--ar-mint);border-color:#5c8f86}.archive-station .archive-station-focus-note{font-size:11px;min-height:53px;color:#242447ab}.archive-station .archive-station-family-label{font-size:9px;padding:7px 9px;background:#24244709;border-radius:8px;color:#24244796}.archive-station .archive-station-disclosure{border-top:1px solid #ffedcf1c;margin-top:20px;padding-top:12px}.archive-station .archive-station-disclosure-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:10px;color:#ffedcf79}.archive-station .archive-station-links{display:flex;flex-wrap:wrap;gap:8px 18px;font-size:10px}.archive-station .archive-station-disclosure details{margin-top:12px;border:1px solid #ffedcf1c;border-radius:12px;padding:11px 14px}.archive-station .archive-station-disclosure summary{font-size:11px;cursor:pointer;color:#ffedcfb6}.archive-station .archive-station-disclosure details p{font-size:11px;color:#ffedcf99;line-height:1.65;margin:10px 0 0;max-width:1050px}.archive-station .archive-station-disclosure details .archive-station-limits-en{font-size:10px;color:#ffedcf73}.archive-station .archive-station-image-error{position:absolute;inset:0;z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:#192039;color:var(--ar-cream);gap:8px;padding:14px}.archive-station .archive-station-image-error>span{font-size:36px;color:var(--ar-coral)}.archive-station .archive-station-image-error p{font-size:12px}.archive-station .archive-station-image-error small{font-size:10px;color:#ffedcf77}.archive-station .archive-station-image-error button{padding:7px 12px;color:var(--ar-ink);background:var(--ar-mint);border-radius:8px;font-size:11px}.archive-station .archive-station-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.archive-station .archive-station-reduced *{transition:none!important}
      .archive-station.archive-station-reduced *{transition:none!important}
      @media(min-width:1400px){.archive-station .archive-station-shell{padding:32px 52px 30px}.archive-station .archive-station-heading{margin:30px 0 24px}.archive-station .archive-station-grid{grid-template-columns:minmax(0,1fr) 355px;gap:42px}.archive-station .archive-station-notebook{padding:27px}.archive-station .archive-station-display{max-height:460px}}
      @media(max-width:1000px){.archive-station .archive-station-shell{padding:23px 24px}.archive-station .archive-station-grid{gap:22px;grid-template-columns:minmax(0,1fr) 295px}.archive-station .archive-station-notebook{padding:23px 19px}.archive-station .archive-station-display{aspect-ratio:1.6}.archive-station .archive-station-stage-strip{gap:6px}.archive-station .archive-station-stage strong{font-size:10px}.archive-station .archive-station-stage small{font-size:7px}.archive-station .archive-station-stage-number{font-size:7px;left:6px}.archive-station .archive-station-heading-note{max-width:255px;font-size:11px}.archive-station .archive-station-tab{padding-inline:12px}}
      @media(max-width:720px){.archive-station .archive-station-shell{padding:18px 19px 24px}.archive-station .archive-station-brand{font-size:9px;letter-spacing:.07em;gap:8px}.archive-station .archive-station-brand>span{width:32px;height:32px;border-radius:11px}.archive-station .archive-station-brand svg{width:20px;height:20px}.archive-station .archive-station-exit{font-size:11px;padding:8px 12px}.archive-station .archive-station-heading{margin:23px 0 19px;display:block}.archive-station .archive-station-heading-note{max-width:360px;margin-top:11px;font-size:11px}.archive-station h1{font-size:33px}.archive-station .archive-station-tabs{gap:3px;margin-bottom:20px}.archive-station .archive-station-tab{padding:11px 7px 12px;font-size:10px;gap:5px;flex:1;justify-content:center}.archive-station .archive-station-tab svg{width:16px;height:16px}.archive-station .archive-station-check{width:8px;font-size:9px}.archive-station .archive-station-grid{grid-template-columns:1fr;gap:20px}.archive-station .archive-station-desk{padding:0 0 8px}.archive-station .archive-station-display{aspect-ratio:1.72}.archive-station .archive-station-instrument{padding:12px 10px 8px;border-radius:22px}.archive-station .archive-station-instrument-bar{padding-top:8px;font-size:8px}.archive-station .archive-station-knobs i{width:12px;height:4px}.archive-station .archive-station-knobs b{width:13px;height:13px;border-width:2px}.archive-station .archive-station-caption{padding-top:15px}.archive-station .archive-station-stage{padding-top:14px;padding-bottom:11px}.archive-station .archive-station-stage svg{width:28px;height:28px}.archive-station .archive-station-stage strong{font-size:10px}.archive-station .archive-station-stage small{font-size:6px}.archive-station .archive-station-scrub{font-size:9px}.archive-station .archive-station-notebook{padding:24px 23px;border-radius:21px}.archive-station .archive-station-notebook h2{font-size:21px}.archive-station .archive-station-note{font-size:12px}.archive-station .archive-station-order-slot{height:59px}.archive-station .archive-station-order-pool button{font-size:11px;padding:10px 5px}.archive-station .archive-station-feedback{font-size:11px}.archive-station .archive-station-record-captions{font-size:9px;gap:12px}.archive-station .archive-station-record-captions strong{font-size:9px}.archive-station .archive-station-desktop-note{font-size:9px}.archive-station .archive-station-wipe-label{font-size:8px;padding:4px 6px}.archive-station .archive-station-quiz button{font-size:12px;padding:10px}.archive-station .archive-station-focuses button{font-size:11px;padding:8px 12px}.archive-station .archive-station-focus-note{min-height:0;margin-bottom:14px}.archive-station .archive-station-disclosure{margin-top:22px}.archive-station .archive-station-disclosure-top{font-size:9px}.archive-station .archive-station-disclosure details p{font-size:10px}}
      @media(max-width:360px){.archive-station .archive-station-shell{padding-inline:12px}.archive-station .archive-station-tab{font-size:9px;padding-inline:4px}.archive-station .archive-station-stage strong{font-size:9px}.archive-station .archive-station-stage small{letter-spacing:0}.archive-station .archive-station-desk-top{font-size:8px}}
      @media(prefers-reduced-motion:reduce){.archive-station:not(.archive-station-motion) *{transition:none!important}}
    </style>
    <div class="archive-station-shell">
      <header class="archive-station-top"><div class="archive-station-brand"><span>${icon('archive')}</span>ARCHIVE / OBSERVATION DESK</div><button type="button" class="archive-station-exit" data-action="exit">← 返回星系</button></header>
      <div class="archive-station-heading"><div><p class="archive-station-eyebrow">STATION 05 · 记录与实验</p><h1>每一步，<span>都有来处。</span></h1></div><p class="archive-station-heading-note">转动观测台，翻看制作过程里的真实记录。<br>把试验、成果和仍未解决的问题放在一起。</p></div>
      <div class="archive-station-tabs" role="tablist" aria-label="选择项目档案">
        <button type="button" class="archive-station-tab" role="tab" id="${id}-tab-pipeline" aria-controls="${id}-panel-pipeline" aria-selected="true" tabindex="0" data-tab="pipeline">${icon('parts')}资产管线<span class="archive-station-check" data-check="pipeline"></span></button>
        <button type="button" class="archive-station-tab" role="tab" id="${id}-tab-sculpt" aria-controls="${id}-panel-sculpt" aria-selected="false" tabindex="-1" data-tab="sculpt">${icon('lens')}WorldSculpt<span class="archive-station-check" data-check="sculpt"></span></button>
        <button type="button" class="archive-station-tab" role="tab" id="${id}-tab-pilgrim" aria-controls="${id}-panel-pilgrim" aria-selected="false" tabindex="-1" data-tab="pilgrim">${icon('terminal')}AI 朝圣者<span class="archive-station-check" data-check="pilgrim"></span></button>
      </div>
      <section role="tabpanel" id="${id}-panel-pipeline" aria-labelledby="${id}-tab-pipeline" data-panel="pipeline">
        <div class="archive-station-grid"><div class="archive-station-desk">
          <div class="archive-station-desk-top"><span class="archive-station-lamp">已记录证据 / RECORDED EVIDENCE</span><span data-stage-counter>REEL 01 / 04</span></div>
          <div class="archive-station-instrument">${mediaFrame('pipeline', pipeline.gallery[0])}<div class="archive-station-instrument-bar"><span data-screen-title>01 · CONCEPT / 概念</span><span class="archive-station-knobs" aria-hidden="true"><i></i><i></i><i></i><b></b></span></div></div>
          <p class="archive-station-caption"><span data-caption="pipeline"></span><span class="archive-station-caption-en" data-caption-en="pipeline"></span></p>
          <div class="archive-station-stage-strip" role="group" aria-label="选择资产制作阶段">${stageButtons('pipeline', stages)}</div>
          <label class="archive-station-scrub"><span>滑动翻看四个阶段</span><input type="range" min="0" max="3" step="1" value="0" data-control="pipeline" aria-label="资产制作记录阶段"><output data-stage-output>1 / 4</output></label>
          <p class="archive-station-desktop-note">${icon('archive')}<span>四张图记录不同流程阶段；并非严格的单资产前后对照。</span></p>
        </div><aside class="archive-station-notebook" aria-label="资产管线观察笔记">
          <p class="archive-station-kicker">FIELD NOTES / 01</p><h2>从想法到场景</h2><p class="archive-station-note" data-pipeline-note></p>
          <div class="archive-station-rule"></div><div class="archive-station-mini-title">把制作顺序接起来 <small>本地小练习</small></div><p class="archive-station-note">依次点选阶段，试着还原这条制作路线。</p>
          <div class="archive-station-order-slots" aria-label="你选择的阶段顺序">${Array.from({ length: 4 }, (_, index) => `<div class="archive-station-order-slot" data-slot="${index}"><span>0${index + 1}</span></div>`).join('')}</div>
          <div class="archive-station-order-pool" role="group" aria-label="可选制作阶段">${[2, 0, 3, 1].map(index => `<button type="button" data-order="${index}">${stages[index].title}</button>`).join('')}</div>
          <div class="archive-station-order-actions"><button type="button" class="archive-station-small-button" data-action="undo-order" disabled>撤回</button><button type="button" class="archive-station-small-button" data-action="reset-order">重排</button><button type="button" class="archive-station-small-button" data-action="check-order" disabled>检查顺序</button></div>
          <p class="archive-station-feedback" data-order-feedback role="status">概念先行，再让候选经过检查与整合。</p>
          <button type="button" class="archive-station-complete" data-complete="pipeline" disabled>记录这次观察 ↗</button><p class="archive-station-progress" data-progress="pipeline"></p>
        </aside></div>
      </section>
      <section role="tabpanel" id="${id}-panel-sculpt" aria-labelledby="${id}-tab-sculpt" data-panel="sculpt" hidden>
        <div class="archive-station-grid"><div class="archive-station-desk">
          <div class="archive-station-desk-top"><span class="archive-station-lamp">封存测试 / ARCHIVED TEST</span><span>SURFACE / 002</span></div>
          <div class="archive-station-instrument"><div class="archive-station-display archive-station-compare" data-media="sculpt" aria-label="WorldSculpt 碎片输出与修复表面，使用下方滑杆比较记录">
            <img class="archive-station-repaired" src="${escape(asset(sculpt.gallery[1].src))}" alt="${escape(sculpt.gallery[1].captionZh)}" draggable="false"><img class="archive-station-fragmented" src="${escape(asset(sculpt.gallery[0].src))}" alt="${escape(sculpt.gallery[0].captionZh)}" draggable="false">
            <span class="archive-station-wipe-label">碎片记录</span><span class="archive-station-wipe-label">修复记录</span><div class="archive-station-wipe-line" aria-hidden="true"></div><div class="archive-station-image-error" hidden><span aria-hidden="true">◌</span><p>对照记录暂时没有载入。</p><button type="button" data-retry="sculpt">重新载入图片</button><small>仍可阅读图注与下方公开来源。</small></div>
          </div><div class="archive-station-instrument-bar"><span>DIAGNOSE → REMAP → INSPECT</span><span class="archive-station-knobs" aria-hidden="true"><i></i><i></i><i></i><b></b></span></div></div>
          <label class="archive-station-scrub"><span>← 更多修复记录</span><input type="range" min="0" max="100" value="50" data-control="sculpt" aria-label="碎片记录与修复记录的分界位置"><span>更多碎片记录 →</span></label>
          <div class="archive-station-record-captions">${sculpt.gallery.map((record, index) => `<p><strong>0${index + 1} / ${index ? '修复表面' : '早期输出'}</strong>${escape(record.captionZh)}<span class="archive-station-caption-en">${escape(record.captionEn)}</span></p>`).join('')}</div>
          <p class="archive-station-desktop-note">${icon('lens')}<span>拖动分界线，检查两个已归档阶段。它们是不同截图，未作像素配准；修复后仍有残留缺陷。</span></p>
        </div><aside class="archive-station-notebook" aria-label="WorldSculpt 诊断笔记"><p class="archive-station-kicker">FIELD NOTES / 02</p><h2>先找原因，<br>再看表面。</h2><p class="archive-station-note">${escape(sculpt.summaryZh)}</p><div class="archive-station-meter"><strong>99.471<small>%</small></strong><span>修复网格最大连通分量的面占比</span><div class="archive-station-meter-line" aria-hidden="true"></div></div><p class="archive-station-metric-note">这个数值不是重建准确率。</p>
          <div class="archive-station-rule"></div><div class="archive-station-mini-title">这次定位到什么问题？ <small>可选小练习</small></div><div class="archive-station-quiz" role="group" aria-label="选择公开记录中的诊断结果"><button type="button" data-answer="texture" aria-pressed="false">贴图分辨率太低</button><button type="button" data-answer="weights" aria-pressed="false">模型权重键不匹配</button><button type="button" data-answer="lighting" aria-pressed="false">场景光照强度不足</button></div><p class="archive-station-feedback" data-quiz-feedback role="status">答案就藏在上方诊断笔记里。</p>
          <button type="button" class="archive-station-complete" data-complete="sculpt" disabled>记录这次观察 ↗</button><p class="archive-station-progress" data-progress="sculpt">拖动分界线，检查归档的两个阶段。</p>
        </aside></div>
      </section>
      <section role="tabpanel" id="${id}-panel-pilgrim" aria-labelledby="${id}-tab-pilgrim" data-panel="pilgrim" hidden>
        <div class="archive-station-grid"><div class="archive-station-desk">
          <div class="archive-station-desk-top"><span class="archive-station-lamp">视觉与制作研究 / PRODUCTION STUDY</span><span data-pilgrim-counter>FILE 01 / 04</span></div>
          <div class="archive-station-instrument">${mediaFrame('pilgrim', pilgrimStages[0].record)}<div class="archive-station-instrument-bar"><span data-pilgrim-screen>AI PILGRIM / CONCEPT</span><span class="archive-station-knobs" aria-hidden="true"><i></i><i></i><i></i><b></b></span></div></div>
          <p class="archive-station-caption"><span data-caption="pilgrim"></span><span class="archive-station-caption-en" data-caption-en="pilgrim"></span></p>
          <div class="archive-station-stage-strip" role="group" aria-label="选择 AI 朝圣者制作记录">${stageButtons('pilgrim', pilgrimStages)}</div>
          <p class="archive-station-desktop-note">${icon('concept')}<span>概念、资产与场景属于同一视觉制作系列。机械资产与场景图复用资产管线的记录。</span></p>
        </div><aside class="archive-station-notebook" aria-label="AI 朝圣者观察笔记"><p class="archive-station-kicker">FIELD NOTES / 03</p><h2>同一个世界，<br>不同的观察角度。</h2><p class="archive-station-note" data-pilgrim-note></p>
          <div class="archive-station-rule"></div><div class="archive-station-mini-title">这次你想观察什么？</div><div class="archive-station-focuses" role="group" aria-label="选择观察重点"><button type="button" data-focus="visual" aria-pressed="true">视觉语言</button><button type="button" data-focus="production" aria-pressed="false">制作衔接</button><button type="button" data-focus="interaction" aria-pressed="false">终端角色</button></div>
          <div class="archive-station-route" aria-hidden="true"><span class="archive-station-route-item" data-route="visual">${icon('concept')}概念</span><span class="archive-station-route-item" data-route="production">${icon('parts')}资产 / 场景</span><span class="archive-station-route-item" data-route="interaction">${icon('terminal')}终端</span></div><p class="archive-station-focus-note" data-focus-note></p><p class="archive-station-family-label">这是视觉与制作研究，不代表多个独立 Agent 已实现。这里没有实时 AI 运行。</p>
          <button type="button" class="archive-station-complete" data-complete="pilgrim" disabled>记录这次观察 ↗</button><p class="archive-station-progress" data-progress="pilgrim"></p>
        </aside></div>
      </section>
      <footer class="archive-station-disclosure"><div class="archive-station-disclosure-top"><span data-project-status></span><div class="archive-station-links" data-source-links></div></div><details><summary>阅读证据边界与项目说明</summary><p data-source-summary></p><p data-source-limits></p><p class="archive-station-limits-en" data-source-limits-en></p><p>本观测台仅用于本地查看公开记录与完成练习。完成标记只表示浏览器内的观察进度，不表示运行了原项目、修复了网格或完成了资产生产。</p></details></footer>
      <p class="archive-station-sr" role="status" aria-live="polite" data-announcement></p>
    </div>`;
  if (!reduced) root.classList.add('archive-station-motion');
  host.append(root);
  const $ = selector => root.querySelector(selector);
  const $$ = selector => Array.from(root.querySelectorAll(selector));
  const abort = new AbortController();
  const listen = (target, type, listener, options = {}) => target.addEventListener(type, listener, { ...options, signal: abort.signal });
  const state = { tab: 'pipeline', pipeline: 0, pilgrim: 0, focus: 'visual', wipe: 50, order: [], orderChecked: false, orderCorrect: false, sculptTouched: false, completed: new Set(), pipelineViewed: new Set([0]), pilgrimViewed: new Set([0]) };
  let alive = true;
  let callbackSent = false;
  let dragging = null;
  const tabKeys = ['pipeline', 'sculpt', 'pilgrim'];
  const projectForTab = { pipeline, sculpt, pilgrim };
  const say = message => { $('[data-announcement]').textContent = message; };

  function showImage(name, record) {
    const frame = $(`[data-media="${name}"]`);
    const image = frame.querySelector('img');
    const next = asset(record.src);
    image.alt = record.captionZh;
    if (image.src !== next) {
      frame.querySelector('.archive-station-image-error').hidden = true;
      image.src = next;
    }
    $(`[data-caption="${name}"]`).textContent = record.captionZh;
    $(`[data-caption-en="${name}"]`).textContent = record.captionEn;
  }

  function updateProgress() {
    const ready = { pipeline: state.pipelineViewed.size === 4 || state.orderCorrect, sculpt: state.sculptTouched, pilgrim: [0, 1, 2].every(index => state.pilgrimViewed.has(index)) };
    for (const tab of tabKeys) {
      const completed = state.completed.has(tab);
      const button = $(`[data-complete="${tab}"]`);
      button.disabled = completed || !ready[tab];
      button.textContent = completed ? '✓ 已记录这次观察' : '记录这次观察 ↗';
      button.classList.toggle('is-complete', completed);
      $(`[data-check="${tab}"]`).textContent = completed ? '✓' : '';
    }
    $('[data-progress="pipeline"]').textContent = state.completed.has('pipeline') ? '本地观察完成 · 未调用生成或制作服务' : ready.pipeline ? '四阶段已查看，或顺序练习已完成。' : `已查看 ${state.pipelineViewed.size} / 4 个阶段 · 看完记录或完成顺序练习`;
    $('[data-progress="sculpt"]').textContent = state.completed.has('sculpt') ? '本地观察完成 · 未运行重建或修复' : state.sculptTouched ? '已移动分界线，可以记录这次观察。' : '拖动分界线，检查归档的两个阶段。';
    $('[data-progress="pilgrim"]').textContent = state.completed.has('pilgrim') ? '本地观察完成 · 未运行任何独立 Agent' : ready.pilgrim ? '概念、资产与场景已查看，可以记录观察。' : `概念 / 资产 / 场景已查看 ${[0, 1, 2].filter(index => state.pilgrimViewed.has(index)).length} / 3`;
  }

  function selectPipeline(index, announce = true) {
    state.pipeline = Math.max(0, Math.min(3, index));
    state.pipelineViewed.add(state.pipeline);
    const stage = stages[state.pipeline];
    showImage('pipeline', pipeline.gallery[state.pipeline]);
    $('[data-stage-counter]').textContent = `REEL 0${state.pipeline + 1} / 04`;
    $('[data-screen-title]').textContent = `0${state.pipeline + 1} · ${stage.en} / ${stage.title}`;
    $('[data-pipeline-note]').textContent = stage.note;
    $('[data-control="pipeline"]').value = String(state.pipeline);
    $('[data-control="pipeline"]').setAttribute('aria-valuetext', `第 ${state.pipeline + 1} 阶段：${stage.title}`);
    $('[data-stage-output]').textContent = `${state.pipeline + 1} / 4`;
    $$('[data-pipeline-stage]').forEach(button => {
      const number = Number(button.dataset.pipelineStage);
      button.setAttribute('aria-pressed', String(number === state.pipeline));
      button.classList.toggle('is-viewed', state.pipelineViewed.has(number));
    });
    updateProgress();
    if (announce) say(`第 ${state.pipeline + 1} 阶段，${stage.title}。${pipeline.gallery[state.pipeline].captionZh}`);
  }

  function selectPilgrim(index, announce = true) {
    state.pilgrim = Math.max(0, Math.min(3, index));
    state.pilgrimViewed.add(state.pilgrim);
    const stage = pilgrimStages[state.pilgrim];
    showImage('pilgrim', stage.record);
    $('[data-pilgrim-counter]').textContent = `FILE 0${state.pilgrim + 1} / 04`;
    $('[data-pilgrim-screen]').textContent = `AI PILGRIM / ${stage.en}`;
    $('[data-pilgrim-note]').textContent = stage.note;
    $$('[data-pilgrim-stage]').forEach(button => {
      const number = Number(button.dataset.pilgrimStage);
      button.setAttribute('aria-pressed', String(number === state.pilgrim));
      button.classList.toggle('is-viewed', state.pilgrimViewed.has(number));
    });
    updateProgress();
    if (announce) say(`${stage.title}。${stage.record.captionZh}`);
  }

  function selectFocus(focus, announce = true) {
    const notes = {
      visual: '高亮概念记录：观察长形轮廓、服饰与机械结构如何建立共同的科幻视觉语言。',
      production: '高亮资产与场景记录：对照候选资产与环境整合，留意人工检查和制作衔接。',
      interaction: '高亮终端记录：查看已发表的档案终端角色截图。截图不证明多个独立 Agent 系统。',
    };
    if (!notes[focus]) return;
    state.focus = focus;
    $$('[data-focus]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.focus === focus)));
    $$('[data-route]').forEach(item => item.classList.toggle('is-focus', item.dataset.route === focus));
    $$('[data-pilgrim-stage]').forEach(button => button.classList.toggle('is-focus', pilgrimStages[Number(button.dataset.pilgrimStage)].focus === focus));
    $('[data-focus-note]').textContent = notes[focus];
    if (announce) say(notes[focus]);
  }

  function selectTab(tab, focus = false) {
    if (!tabKeys.includes(tab)) return;
    state.tab = tab;
    $$('[data-tab]').forEach(button => {
      const selected = button.dataset.tab === tab;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (selected && focus) button.focus();
    });
    $$('[data-panel]').forEach(panel => { panel.hidden = panel.dataset.panel !== tab; });
    const project = projectForTab[tab];
    $('[data-project-status]').textContent = `${project.titleEn} · ${project.status}`;
    const sources = [...project.evidenceSources];
    if (tab === 'pilgrim') sources.push({ url: pipeline.evidenceSources[0].url, label: '同系列资产制作记录 / 复用图来源' });
    $('[data-source-links]').innerHTML = sources.map(source => `<a href="${escape(source.url)}" target="_blank" rel="noopener noreferrer">${escape(source.label)} ↗</a>`).join('');
    $('[data-source-summary]').textContent = project.summaryZh;
    $('[data-source-limits]').textContent = project.knownLimitationsZh;
    $('[data-source-limits-en]').textContent = project.knownLimitationsEn;
  }

  function renderOrder() {
    $$('[data-slot]').forEach((slot, index) => {
      const choice = state.order[index];
      const filled = choice !== undefined;
      slot.innerHTML = filled ? `${icon(stages[choice].icon)}<span>${escape(stages[choice].title)}</span>` : `<span>0${index + 1}</span>`;
      slot.classList.toggle('is-filled', filled);
      slot.classList.toggle('is-correct', state.orderChecked && filled && choice === index);
      slot.classList.toggle('is-wrong', state.orderChecked && filled && choice !== index);
      slot.setAttribute('aria-label', `第 ${index + 1} 步：${filled ? stages[choice].title : '待选择'}${state.orderChecked && filled ? choice === index ? '，顺序正确' : '，顺序需调整' : ''}`);
    });
    $$('[data-order]').forEach(button => { button.disabled = state.order.includes(Number(button.dataset.order)); });
    $('[data-action="undo-order"]').disabled = state.order.length === 0;
    $('[data-action="check-order"]').disabled = state.order.length !== 4;
    updateProgress();
  }

  function setWipe(value, touched = true) {
    state.wipe = Math.max(0, Math.min(100, Number(value)));
    if (touched) state.sculptTouched = true;
    $('.archive-station-fragmented').style.clipPath = `inset(0 ${100 - state.wipe}% 0 0)`;
    $('.archive-station-wipe-line').style.left = `${state.wipe}%`;
    $('[data-control="sculpt"]').value = String(state.wipe);
    $('[data-control="sculpt"]').setAttribute('aria-valuetext', `左侧碎片记录 ${Math.round(state.wipe)}%，右侧修复记录 ${Math.round(100 - state.wipe)}%`);
    updateProgress();
  }

  function inspectImage(frame) {
    const images = Array.from(frame.querySelectorAll('img'));
    frame.querySelector('.archive-station-image-error').hidden = !images.some(image => image.complete && image.naturalWidth === 0);
  }
  $$('[data-media]').forEach(frame => {
    frame.querySelectorAll('img').forEach(image => {
      listen(image, 'error', () => inspectImage(frame));
      listen(image, 'load', () => inspectImage(frame));
    });
    inspectImage(frame);
  });

  listen(root, 'click', event => {
    const button = event.target.closest('button');
    if (!button || !root.contains(button) || button.disabled) return;
    if (button.dataset.tab) { selectTab(button.dataset.tab); return; }
    if (button.dataset.pipelineStage !== undefined) { selectPipeline(Number(button.dataset.pipelineStage)); return; }
    if (button.dataset.pilgrimStage !== undefined) { selectPilgrim(Number(button.dataset.pilgrimStage)); return; }
    if (button.dataset.focus) { selectFocus(button.dataset.focus); return; }
    if (button.dataset.order !== undefined) {
      const choice = Number(button.dataset.order);
      if (state.order.includes(choice) || state.order.length === 4) return;
      state.order.push(choice); state.orderChecked = false; state.orderCorrect = false;
      renderOrder();
      $('[data-order-feedback]').textContent = state.order.length === 4 ? '四个阶段已就位。检查一下这条路线。' : `第 ${state.order.length} 步：${stages[choice].title}。继续选择下一个阶段。`;
      const next = $$('[data-order]').find(item => !item.disabled);
      (next || $('[data-action="check-order"]')).focus({ preventScroll: true });
      return;
    }
    if (button.dataset.answer) {
      const correct = button.dataset.answer === 'weights';
      $$('[data-answer]').forEach(item => { item.setAttribute('aria-pressed', String(item === button)); item.classList.toggle('is-correct', item === button && correct); });
      $('[data-quiz-feedback]').textContent = correct ? '✓ 正确。记录定位到权重键不匹配，随后采用运行时重映射与严格加载检查。' : '再看诊断笔记：这次问题出在权重加载的键名匹配。你可以重新选择。';
      return;
    }
    if (button.dataset.complete) {
      const tab = button.dataset.complete;
      state.completed.add(tab); updateProgress();
      say('已记录本地观察进度。没有调用原项目或外部服务。');
      if (!callbackSent) { callbackSent = true; onComplete({ projectId: projectForTab[tab].id, activity: 'local-evidence-inspection' }); }
      return;
    }
    if (button.dataset.retry) {
      const frame = $(`[data-media="${button.dataset.retry}"]`);
      frame.querySelector('.archive-station-image-error').hidden = true;
      frame.querySelectorAll('img').forEach(image => { const source = image.src; image.removeAttribute('src'); image.src = source; });
      say('正在重新载入公开记录图片。');
      return;
    }
    switch (button.dataset.action) {
      case 'exit': onExit(); break;
      case 'undo-order': state.order.pop(); state.orderCorrect = false; state.orderChecked = false; renderOrder(); $('[data-order-feedback]').textContent = '已撤回最后一步，继续选择阶段。'; break;
      case 'reset-order': state.order = []; state.orderCorrect = false; state.orderChecked = false; renderOrder(); $('[data-order-feedback]').textContent = '已清空顺序，从概念开始重新排列。'; break;
      case 'check-order':
        state.orderChecked = true;
        state.orderCorrect = state.order.length === 4 && state.order.every((value, index) => value === index);
        renderOrder();
        $('[data-order-feedback]').textContent = state.orderCorrect ? '✓ 接起来了：概念 → 生成候选 → Blender 检查 → Unreal 整合。人工检查仍是流程的一部分。' : '有些步骤需要调整。生成候选之后先做 Blender 检查，再进入 Unreal 场景。可撤回或重排。';
        break;
    }
  });
  listen(root, 'input', event => {
    if (event.target.dataset.control === 'pipeline') selectPipeline(Number(event.target.value), false);
    if (event.target.dataset.control === 'sculpt') setWipe(event.target.value);
  });
  listen($('.archive-station-tabs'), 'keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabKeys.length - 1 : (tabKeys.indexOf(state.tab) + (event.key === 'ArrowLeft' ? -1 : 1) + tabKeys.length) % tabKeys.length;
    selectTab(tabKeys[next], true);
  });
  const compare = $('.archive-station-compare');
  function positionWipe(event) {
    const bounds = compare.getBoundingClientRect();
    if (bounds.width > 0) setWipe(((event.clientX - bounds.left) / bounds.width) * 100);
  }
  listen(compare, 'pointerdown', event => {
    if (event.target.closest('button') || (event.pointerType === 'mouse' && event.button !== 0)) return;
    dragging = event.pointerId;
    compare.setPointerCapture?.(event.pointerId);
    positionWipe(event);
  });
  listen(compare, 'pointermove', event => { if (dragging === event.pointerId) positionWipe(event); });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) listen(compare, type, () => { dragging = null; });

  selectPipeline(0, false);
  selectPilgrim(0, false);
  selectFocus('visual', false);
  selectTab('pipeline');
  setWipe(50, false);
  renderOrder();

  return () => {
    if (!alive) return;
    alive = false;
    dragging = null;
    abort.abort();
    root.remove();
  };
}
