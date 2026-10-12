// Public-source audit, 2026-10-10. Status refers to original projects; demoType refers to browser interactions.
export const PROJECTS = [
  {
    "id": "worldir",
    "slug": "worldir",
    "titleEn": "WORLDIR — Scene Compiler",
    "titleZh": "WORLDIR — 场景编译",
    "category": "worldir",
    "summaryEn": "Separate evidence, proposals and accepted decisions, then compile a fixed Build Plan. The historical floor case records six source-supported and three explicitly inferred placements sharing one mesh.",
    "summaryZh": "分离证据、提案与接受决策，再编译固定 Build Plan。历史地板案例记录六处源支持与三处显式设计推断，共享一个网格。",
    "techStack": [
      "Python",
      "Blender",
      "Scene Graph",
      "Unreal Engine"
    ],
    "status": "In Development",
    "demoType": "INTERACTIVE SIMULATION",
    "evidenceSources": [
      {
        "url": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/projects/worldir.html",
        "label": "Public portfolio case study / 公开案例"
      }
    ],
    "coverImage": "./assets/evidence/worldir-reconstruction.png",
    "gallery": [
      {
        "src": "./assets/evidence/worldir-reconstruction.png",
        "captionEn": "Recorded v1 reconstruction: preserve unsupported gaps.",
        "captionZh": "v1 已保存重建图：保留无支持缺口。"
      },
      {
        "src": "./assets/evidence/worldir-production.png",
        "captionEn": "Recorded v1 production: inferred placements retain separate provenance.",
        "captionZh": "v1 已保存生产图：推断放置保留独立来源。"
      }
    ],
    "video": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/assets/projects/worldir/video/worldir-film.mp4",
    "externalUrl": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/projects/worldir.html",
    "stationId": "worldir",
    "interactionType": "scene-compiler",
    "publicDisclosureStatus": "PUBLIC_PORTFOLIO",
    "knownLimitationsEn": "The browser is an interactive illustration. v2 Core uses synthetic fixtures; Blender validation is review-pending with environment-blocked items. Real-provider integration and actual v2 Unreal execution remain unverified. Source units are not calibrated metres.",
    "knownLimitationsZh": "浏览器为交互示意。v2 Core 使用合成输入；Blender 验证仍待审查且有环境受阻项。真实 provider 贯通与 v2 Unreal 实际执行仍待验证，源单位未经米制标定。"
  },
  {
    "id": "mate",
    "slug": "mate",
    "titleEn": "MATE — Material Studio",
    "titleZh": "MATE — 材质工作室",
    "category": "mate",
    "summaryEn": "Inspect GLB assets, review external-model material proposals, bind actual targets and iterate editable paint-chipping and dust effects. Compare two published screenshots of the same aircraft.",
    "summaryZh": "检查 GLB、审核外部模型材质建议、绑定真实目标，并迭代可编辑掉漆与积灰效果。对比同一飞行器的两张公开截图。",
    "techStack": [
      "Electron",
      "TypeScript",
      "Three.js",
      "Qwen",
      "Web Workers"
    ],
    "status": "Completed Prototype",
    "demoType": "INTERACTIVE SIMULATION",
    "evidenceSources": [
      {
        "url": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/projects/mate.html#material-control",
        "label": "Public portfolio case study / 公开案例"
      }
    ],
    "coverImage": "./assets/evidence/mate-original.png",
    "gallery": [
      {
        "src": "./assets/evidence/mate-original.png",
        "captionEn": "Original surface: published prototype screenshot.",
        "captionZh": "原始表面：已公开原型截图。"
      },
      {
        "src": "./assets/evidence/mate-treated.png",
        "captionEn": "Treated surface: same asset, recorded paint-chipping preview.",
        "captionZh": "处理表面：同一资产的已录制掉漆预览。"
      },
      {
        "src": "./assets/evidence/mate-effect-stack.webp",
        "captionEn": "Actual editable effect-stack interface.",
        "captionZh": "真实可编辑效果栈界面。"
      }
    ],
    "video": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/assets/projects/mate/video/mate-overview.mp4",
    "externalUrl": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/projects/mate.html#material-control",
    "stationId": "mate",
    "interactionType": "material-comparison",
    "publicDisclosureStatus": "PUBLIC_PORTFOLIO",
    "knownLimitationsEn": "The comparison is recorded evidence; browser knobs are a separate visual simulation. Texture baking, PBR export and asset packaging are unfinished. Candidate-mask coverage is not segmentation accuracy.",
    "knownLimitationsZh": "对比为已记录证据；网页参数是独立视觉模拟。纹理烘焙、PBR 输出与资产打包尚未完成。候选遮罩覆盖率不等于分区准确率。"
  },
  {
    "id": "npc",
    "slug": "npc",
    "titleEn": "AI NPC Interaction Prototype",
    "titleZh": "AI NPC 交互原型",
    "category": "npc",
    "summaryEn": "The UE5 prototype connects proximity prompts, input handoff, dialogue UI, API responses and current-session conversation history.",
    "summaryZh": "UE5 原型连接距离提示、输入切换、对话界面、API 响应与当前会话记录。",
    "techStack": [
      "Unreal Engine 5",
      "Blueprint",
      "UI",
      "External API"
    ],
    "status": "Completed Prototype",
    "demoType": "INTERACTIVE SIMULATION",
    "evidenceSources": [
      {
        "url": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/projects/ai-npc.html",
        "label": "Public portfolio case study / 公开案例"
      }
    ],
    "coverImage": "./assets/evidence/npc-dialogue.png",
    "gallery": [
      {
        "src": "./assets/evidence/npc-dialogue.png",
        "captionEn": "Actual UE5 dialogue screenshot; not this browser’s live AI.",
        "captionZh": "真实 UE5 对话截图；不代表此网页连接了 AI。"
      }
    ],
    "video": null,
    "externalUrl": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/projects/ai-npc.html",
    "stationId": "npc",
    "interactionType": "scripted-dialogue",
    "publicDisclosureStatus": "PUBLIC_PORTFOLIO",
    "knownLimitationsEn": "This playground uses scripted dialogue, not a live LLM. The original prototype has limited memory and prototype-level error handling, with no production authentication or offline fallback. No recorded video is published.",
    "knownLimitationsZh": "本游戏采用预设对话，未连接实时 LLM。原型记忆有限、错误处理处于原型阶段，无生产级认证或离线回退。未发布录屏。"
  },
  {
    "id": "asset-pipeline",
    "slug": "asset-pipeline",
    "titleEn": "Generative 3D Asset Pipeline",
    "titleZh": "生成式 3D 资产管线",
    "category": "factory",
    "summaryEn": "Explore published concept, generated asset, Blender breakdown and Unreal integration stages. Manual cleanup and repeated inspection turn candidates into scene prototypes.",
    "summaryZh": "探索公开概念、生成资产、Blender 拆分与 Unreal 整合阶段。人工清理与反复检查使候选成为场景原型。",
    "techStack": [
      "ComfyUI",
      "Stable Diffusion",
      "Tripo",
      "Blender",
      "Unreal Engine 5"
    ],
    "status": "Experiment",
    "demoType": "INTERACTIVE SIMULATION",
    "evidenceSources": [
      {
        "url": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/projects/ai-asset-pipeline.html#asset-production",
        "label": "Public portfolio case study / 公开案例"
      }
    ],
    "coverImage": "./assets/evidence/factory-concept.png",
    "gallery": [
      {
        "src": "./assets/evidence/factory-concept.png",
        "captionEn": "Published visual/concept family, not a generated mesh.",
        "captionZh": "公开视觉与概念系列，并非生成网格。"
      },
      {
        "src": "./assets/evidence/factory-generated.png",
        "captionEn": "Published generated spacecraft candidate.",
        "captionZh": "公开生成飞船候选。"
      },
      {
        "src": "./assets/evidence/factory-blender.png",
        "captionEn": "Published component breakdown for inspection and assembly.",
        "captionZh": "公开组件拆分，用于检查与组装。"
      },
      {
        "src": "./assets/evidence/factory-unreal.png",
        "captionEn": "Published real-time environment integration.",
        "captionZh": "公开实时场景整合效果。"
      }
    ],
    "video": null,
    "externalUrl": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/projects/ai-asset-pipeline.html#asset-production",
    "stationId": "factory",
    "interactionType": "pipeline-inspection",
    "publicDisclosureStatus": "PUBLIC_PORTFOLIO",
    "knownLimitationsEn": "These four images illustrate workflow stages, not a controlled one-object before/after benchmark. No reliable triangle/material/texture totals are supplied for this gallery. Thin geometry, topology, part consistency and material conversion remain limitations.",
    "knownLimitationsZh": "四图展示流程阶段，不是一项严格单资产前后对照。该图库未提供可靠面数、材质或纹理总量。薄结构、拓扑、组件一致性与材质转换仍有限制。"
  },
  {
    "id": "track-assembly",
    "slug": "track-assembly",
    "titleEn": "Track Assembly Tool",
    "titleZh": "赛道重建工具",
    "category": "procedural",
    "summaryEn": "An editor-only Spline workflow classifies regions, applies artist overrides and places repeated meshes through HISM. AI-assisted layout data is upstream of the tool.",
    "summaryZh": "仅编辑器的 Spline 流程进行区域分类、应用美术覆盖并通过 HISM 布置重复网格。AI 布局数据位于工具上游。",
    "techStack": [
      "Unreal Editor Python",
      "Spline",
      "HISM",
      "Tkinter",
      "Slate Bridge"
    ],
    "status": "Completed Prototype",
    "demoType": "INTERACTIVE SIMULATION",
    "evidenceSources": [
      {
        "url": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/projects/track-assembly.html",
        "label": "Public portfolio case study / 公开案例"
      }
    ],
    "coverImage": "./assets/evidence/track-layout.webp",
    "gallery": [
      {
        "src": "./assets/evidence/track-layout.webp",
        "captionEn": "Actual track layout from the recorded editor workflow.",
        "captionZh": "编辑器录制流程中的真实赛道布局。"
      }
    ],
    "video": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/assets/projects/track-assembly/video/track-assembly-demo.mp4",
    "externalUrl": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/projects/track-assembly.html",
    "stationId": "procedural",
    "interactionType": "procedural-workshop",
    "publicDisclosureStatus": "PUBLIC_PORTFOLIO",
    "knownLimitationsEn": "Browser room/track construction is an independent simplified algorithm, not UE execution. Structured-data-driven assembly belongs to this project, not a separately verified room generator. HISM performance improvements have not been measured here.",
    "knownLimitationsZh": "浏览器房间与赛道构建是独立简化算法，未运行 UE。结构化数据搭建属于此项目，不是另一个已验证房间生成器。此处无 HISM 性能收益实测。"
  },
  {
    "id": "triangle-budget",
    "slug": "triangle-budget",
    "titleEn": "Face Value — Triangle Budget Advisor",
    "titleZh": "面子果实 — 几何预算规划",
    "category": "procedural",
    "summaryEn": "Separate visual structure analysis from a deterministic budget calculator. The documented boot example proposes 2,050 minimum, 3,300 balanced and 4,500 high-budget triangles.",
    "summaryZh": "将视觉结构分析与确定性预算计算分开。记录中的鞋子案例提出 2,050 最低候选、3,300 平衡和 4,500 高预算三角面。",
    "techStack": [
      "React",
      "TypeScript",
      "Node.js",
      "Multimodal API"
    ],
    "status": "Completed Prototype",
    "demoType": "INTERACTIVE SIMULATION",
    "evidenceSources": [
      {
        "url": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/projects/ai-asset-pipeline.html#geometry-planner",
        "label": "Public portfolio case study / 公开案例"
      }
    ],
    "coverImage": "./assets/evidence/budget-analysis.png",
    "gallery": [
      {
        "src": "./assets/evidence/budget-analysis.png",
        "captionEn": "Actual analysis UI; budget recommendations are not mesh statistics.",
        "captionZh": "真实分析界面；预算建议不是网格统计。"
      }
    ],
    "video": null,
    "externalUrl": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/projects/ai-asset-pipeline.html#geometry-planner",
    "stationId": "procedural",
    "interactionType": "triangle-budget",
    "publicDisclosureStatus": "PUBLIC_PORTFOLIO",
    "knownLimitationsEn": "These are planning targets for one reference and conditions, not exported mesh counts or device performance. Browser estimates are educational. This is neither decimation nor automatic topology repair.",
    "knownLimitationsZh": "这些是一项参考与条件下的规划目标，不是导出网格面数或设备性能。浏览器估算仅供理解；该工具不是减面或自动拓扑修复。"
  },
  {
    "id": "worldsculpt",
    "slug": "worldsculpt",
    "titleEn": "WorldSculpt — Reconstruction Diagnosis",
    "titleZh": "WorldSculpt — 重建诊断",
    "category": "archive",
    "summaryEn": "A specialist reconstruction experiment diagnosed weight-key mismatch and used runtime remapping with strict loading checks. Published images retain the fragmented and repaired stages.",
    "summaryZh": "专项重建实验定位权重键不匹配，采用运行时重映射与严格加载检查。公开图保留碎片输出与修复阶段。",
    "techStack": [
      "WorldSculpt",
      "Python",
      "Blender",
      "Mesh diagnostics"
    ],
    "status": "Archived Test",
    "demoType": "INTERACTIVE SIMULATION",
    "evidenceSources": [
      {
        "url": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/projects/worldir.html#chair-workflow",
        "label": "Public portfolio case study / 公开案例"
      }
    ],
    "coverImage": "./assets/evidence/worldsculpt-fragmented.webp",
    "gallery": [
      {
        "src": "./assets/evidence/worldsculpt-fragmented.webp",
        "captionEn": "Recorded fragmented output, not a point-cloud success claim.",
        "captionZh": "已记录碎片输出，不将其包装为点云成功成果。"
      },
      {
        "src": "./assets/evidence/worldsculpt-repaired.webp",
        "captionEn": "Recorded repaired surface; residual defects remain.",
        "captionZh": "已记录修复表面，仍有残留缺陷。"
      }
    ],
    "video": null,
    "externalUrl": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/projects/worldir.html#chair-workflow",
    "stationId": "archive",
    "interactionType": "evidence-gallery",
    "publicDisclosureStatus": "PUBLIC_PORTFOLIO",
    "knownLimitationsEn": "Archived branch, not the default pipeline. About 529k vertices / 939k faces describe the early fragmented output. 99.471% is repaired-mesh largest-component face share, not reconstruction accuracy. Hardware and speed are not confirmed by the reviewed public pages.",
    "knownLimitationsZh": "封存分支，未接入默认主流程。约 529k 顶点 / 939k 面属于早期碎片结果。99.471% 是修复网格最大连通分量的面占比，不是重建准确率。本次公开页面未确认硬件与耗时。"
  },
  {
    "id": "ai-pilgrim",
    "slug": "ai-pilgrim",
    "titleEn": "AI Pilgrim — Asset & Interaction Studies",
    "titleZh": "AI 朝圣者 — 资产与交互研究",
    "category": "archive",
    "summaryEn": "A sci-fi visual-development family connects character concepts, mechanical assets and UE scene integration. The NPC screenshot documents an AI Pilgrim archive-terminal role.",
    "summaryZh": "科幻视觉开发系列连接角色概念、机械资产与 UE 场景整合。NPC 截图记录 AI 朝圣者档案终端角色。",
    "techStack": [
      "AI image workflows",
      "Tripo",
      "Blender",
      "Unreal Engine 5"
    ],
    "status": "Experiment",
    "demoType": "INTERACTIVE SIMULATION",
    "evidenceSources": [
      {
        "url": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/projects/ai-asset-pipeline.html#additional-experiments",
        "label": "Public portfolio case study / 公开案例"
      },
      {
        "url": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/projects/ai-npc.html",
        "label": "AI Pilgrim terminal screenshot"
      }
    ],
    "coverImage": "./assets/evidence/factory-concept.png",
    "gallery": [
      {
        "src": "./assets/evidence/factory-concept.png",
        "captionEn": "Published concept family.",
        "captionZh": "公开概念系列。"
      },
      {
        "src": "./assets/evidence/npc-dialogue.png",
        "captionEn": "Published AI Pilgrim archive-terminal interaction screenshot.",
        "captionZh": "公开 AI 朝圣者档案终端交互截图。"
      }
    ],
    "video": null,
    "externalUrl": "https://k-k-ing.github.io/kaixin-technical-art-portfolio/projects/ai-asset-pipeline.html#additional-experiments",
    "stationId": "archive",
    "interactionType": "evidence-gallery",
    "publicDisclosureStatus": "PUBLIC_PORTFOLIO",
    "knownLimitationsEn": "This is a visual/production study within the asset pipeline, not evidence of several independently implemented agents. Playground character voices are original scripted roles.",
    "knownLimitationsZh": "这是资产管线中的视觉与制作研究，不证明多个独立 Agent 已实现。游戏中的角色语气为原创预设角色。"
  }
];
