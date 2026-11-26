import type { Diccionario } from "../tipos";

/** 简体中文（中国大陆）。译自 es.ts。 */
const zh: Diccionario = {
  meta: {
    titulo: "Zexu Guo — 作品集",
    descripcion:
      "Zexu Guo，巴塞罗那的初级开发者（DAM 与 42）。开发 Web 应用、数据库和面向小型企业的工具。正在寻找实习或首份远程初级岗位。",
    descripcionCorta: "初级开发者：Web 应用、数据库和面向小型企业的工具。",
    sitio: "Zexu Guo 的作品集",
    ogAlt: "初级开发者 Zexu Guo 的作品集",
    puesto: "初级开发者",
  },
  ui: {
    saltar: "跳到正文",
    navPrincipal: "主导航",
    nav: { trabajo: "作品", sobreMi: "关于我", contacto: "联系" },
    idioma: "语言",
    disponible: "可入职",
    verTrabajo: "查看作品",
    heroFrase: "初级开发者。从数据库到界面，打造完整的 *Web 应用*。",
    queHago: "(01) — 我做什么",
    trabajoTitulo: "*精选*作品",
    verEnVivo: "查看在线项目",
    abrir: "打开 ↗",
    abrirEn: "在新标签页中打开 {titulo}",
    casoEstudio: "案例分析",
    caso: { problema: "问题", hice: "我做了什么", reto: "技术挑战", resultado: "成果" },
    tambien: "其他项目",
    herramientasTitulo: "我的*技术栈*",
    formacion: "教育背景",
    sobreTitulo: "*幕后*的我",
    sobreFrase: "从硬件和网络，*走向软件。*",
    fuera: "屏幕之外",
    ahoraMismo: "近况",
    actualizado: "更新于 {fecha}",
    hackathonsFrase: "有*截止日期*和团队时，我学得最快——所以我参加黑客松。",
    arrastra: "拖动",
    siguienteFoto: "下一张照片",
    contactoBusco: "正在寻找实习或首份远程初级岗位",
    hablamos: "*聊聊*吧？",
    escribir: "发邮件",
    copiarEmail: "复制邮箱",
    copiado: "已复制 ✓",
    guardarContacto: "保存联系人",
    volverArriba: "回到顶部 ↑",
    noEncontrado: {
      codigo: "错误 404",
      titulo: "页面不存在",
      texto: "链接可能有误，或页面已被移动。完整的作品集都在首页。",
      volver: "返回首页",
    },
  },
  presentacion: { rol: "初级开发者 · 巴塞罗那" },
  manifiesto:
    "我为*小型企业*开发 Web 应用和工具，从数据库一直做到界面。我在 *42 Barcelona* 和 DAM 学习，而我掌握的大部分技能，都来自*亲手打造真正有人用的东西。*",
  cifras: ["附案例分析的项目", "黑客松（2026–2027）", "项目中的自动化测试", "Libft（42）中的 C 函数"],
  tecnico: {
    intro:
      "我从硬件和网络起步，逐渐转向软件，所以无论是数据库还是 Linux 服务器，我都能上手。我的大部分知识都是在搭建真实项目的过程中学到的。",
    stack: [
      { grupo: "编程语言", items: ["C", "Java", "Python", "JavaScript", "TypeScript", "SQL", "HTML 与 CSS"] },
      { grupo: "Web", items: ["Next.js", "React", "Tailwind CSS", "GSAP", "Three.js"] },
      { grupo: "数据与云", items: ["PostgreSQL", "Supabase", "Redis", "Prisma", "NumPy 与 pandas", "Vercel"] },
      { grupo: "系统与工具", items: ["Linux", "Shell", "Git 与 GitHub", "REST API", "Ollama（本地 AI）"] },
    ],
    formacion: [
      {
        titulo: "DAM · 跨平台应用开发（西班牙高级职业教育）",
        lugar: "ITIC Barcelona · 一年级，在读",
        texto: "编程、数据库、计算机系统、标记语言、企业管理（ERP/CRM）及职业英语。",
      },
      {
        titulo: "42 Barcelona",
        lugar: "编程学校 · 在读",
        texto: "没有老师，也没有课表：通过做项目和同学互评来学习。已完成 Shell 与 C 的 Piscine，并完成 Libft（43 个 C 标准库函数）。",
      },
      {
        titulo: "SMX · 微型计算机系统与网络（中级职业教育）",
        lugar: "Escola del Treball · 中级职业课程",
        texto: "计算机组装与维护、网络、操作系统和信息安全。",
      },
    ],
    hackathons:
      "黑客松：与 Logos 团队参加 NASA Space Apps Challenge 2026（Terra Vista），与 Kronos 团队参加 Talent Arena 的 More Than A Hack 2027。",
  },
  sobreMi: {
    texto:
      "我是 Zexu，来自巴塞罗那。我从硬件和网络进入 IT 行业，一步步转向了软件。曾在巴塞罗那和葡萄牙（Erasmus）担任技术支持和系统技术员。我喜欢在打造实用的东西中学习。",
    intereses: [
      { titulo: "攀岩", texto: "室内攀岩和抱石。" },
      { titulo: "模拟经营与建造游戏", texto: "异星工厂、城市：天际线、坎巴拉太空计划。" },
      { titulo: "漫画、动画与电影", texto: "还有大量音乐。" },
      { titulo: "运动", texto: "正在备战铁人三项：健身、跑步和骑行。" },
    ],
    ahora: [
      "正在完成 Libft，准备在 42 的答辩。",
      "就读 DAM 一年级：编程、数据库和系统。",
      "打磨这个作品集和我的项目（教育平台和自动化视频）。",
      "刚参加完第一场黑客松：与 Logos 团队参加 NASA Space Apps Challenge 2026。",
      "正在提交 Kronos——More Than A Hack 2027（Talent Arena）的挑战。",
    ],
    fecha: "2026年11月",
  },
  fotos: {
    perfil: { alt: "Zexu Guo 在浅色背景前微笑的肖像", pie: "Zexu Guo，巴塞罗那" },
    eventoRetrato: { alt: "Zexu Guo 在一场科技活动中双臂交叉", pie: "在一场科技活动中，巴塞罗那" },
    evento: { alt: "Zexu Guo 在一场科技活动中双臂交叉", pie: "在一场科技活动中，巴塞罗那" },
    pitch: {
      alt: "Zexu Guo 手持麦克风，与团队一起在黑客松观众面前进行展示",
      pie: "与 Logos 团队一起展示 · NASA Space Apps Challenge 2026",
    },
  },
  proyectos: {
    "terra-vista": {
      nombre: "Terra Vista · NASA Space Apps Challenge 2026",
      resumen: "与 Logos 团队参加的 NASA 黑客松：为具体的月球或火星任务，找到地球上可以演练的地点。",
      stack: ["Next.js", "TypeScript", "Three.js", "NASA 数据"],
      alt: "地球与旁边的月球，以及带编号的类地外环境地点；左侧是任务说明文字",
      nota: "封面为已上线网站的截图",
      caso: {
        problema: "现有的类地外环境地图回答的是“哪里像月球”。我们问的是：一项具体任务可以在哪里演练？",
        hice: "五人团队：带 3D 地球仪的网站、取自真实考察活动的四项任务、对每个地点逐项条件评分，以及在真实地形上规划基地的模式。",
        reto: "让每个数字都能说明出处，并区分经真实考察验证的结果和仅靠计算得出的结果。",
        resultado: "按时提交并上线，提出了 19 个值得研究的新区域。虽然没有获奖，但收获了这个项目。",
      },
    },
    kronos: {
      nombre: "Kronos · More Than A Hack 2027（Talent Arena）",
      resumen: "基于足球比赛的追踪数据，逐帧判断哪支球队控球。",
      stack: ["Python", "NumPy", "pandas", "马尔可夫模型"],
      alt: "Kronos 封面：透视视角的足球场，红蓝两队球员和足球",
      nota: "封面：根据一场公开数据比赛（SkillCorner）绘制的球场插图，并非挑战赛数据",
      caso: {
        problema: "一整场比赛共 199,319 帧，而足球在 41% 的时间里检测不到。",
        hice: "三状态（主队、客队、死球）隐马尔可夫模型，用 Viterbi 解码，结合三类线索：与球的距离、球队阵型和死球信号。",
        reto: "只用其他比赛来调整 12 个参数，不使用挑战赛比赛的任何标签。",
        resultado: "在 10 场预留比赛上，挑战赛指标（spellF1）从 0.408 提升到 0.528。11月17日提交。",
      },
    },
    granja: {
      nombre: "编程教育平台",
      resumen: "通过编程控制一架农场无人机来学习 Java 和 C 的游戏。代码会被真正编译运行。",
      stack: ["JavaScript", "Three.js", "Postgres", "Vercel"],
      alt: "平台入口界面：包含 10 个世界的岛屿地图和注册表单",
      nota: "封面为公开入口界面的截图",
      caso: {
        problema: "无需安装任何软件即可练习 Java 和 C，并获得类似 42 的自动评测。",
        hice: "浏览器内编辑器、10 个世界共 40 个关卡、账号系统、云存档和每周排行榜。",
        reto: "在共享的免费额度下安全运行他人代码：无特权用户、任务队列和每人执行次数限制。",
        resultado: "已部署，30 个自动化测试全部通过。尚待在真实课堂中试用。",
      },
    },
    "crm-leads": {
      nombre: "潜在客户开发 CRM",
      resumen: "寻找没有网站的本地商家，为其评分，并在销售漏斗中跟进的工具。",
      stack: ["JavaScript", "Vercel Functions", "Redis", "OpenStreetMap"],
      alt: "示意图：商家搜索、线索评分、销售漏斗、日程和发票",
      nota: "运行原理示意图（不含真实数据）",
      caso: {
        problema: "寻找没有网站的本地商家并持续跟进，原本是零散的手工工作。",
        hice: "基于 OpenStreetMap 开放数据的搜索、线索评分、销售漏斗、日程和发票。",
        reto: "不用框架也不用 npm（HTML 和 JavaScript 加 Serverless 函数），生产环境数据存入 Redis，本地则存为文件。",
        resultado: "本地运行正常，暂无真实客户。下一步：验证生产环境并加固 API。",
      },
    },
    "taller-crm": {
      nombre: "维修店 CRM",
      resumen: "客户、维修单、付款、带二维码的取件凭证，以及面向客户的公开进度查询。支持多门店。",
      stack: ["Next.js", "React", "Supabase"],
      alt: "示意图：客户与维修单、付款、二维码凭证和公开进度查询",
      nota: "运行原理示意图（不含真实数据）",
      caso: {
        problema: "维修店需要摆脱电子表格，管理客户、维修和收款。",
        hice: "客户和维修档案、报价、付款与欠款、可打印的二维码凭证，以及公开的进度查询页面。",
      },
    },
    trading: {
      nombre: "算法交易机器人（模拟账户）",
      resumen: "由语言模型提出交易建议，再由代码实现的风控层进行校验。仅使用虚拟资金。",
      stack: ["Python", "OKX API", "Claude API", "测试"],
      alt: "示意图：市场数据、LLM 建议、代码风控层和模拟账户下单",
      nota: "运行原理示意图（不含交易记录和余额）",
      caso: {
        problema: "在投资决策中使用语言模型，同时不让它承担过度风险。",
        hice: "LLM 负责提议，代码中的风控规则校验每一笔订单。程序会拒绝任何非模拟账户。",
        reto: "确保本地持仓始终与交易所一致：自动对账和状态告警。",
        resultado: "170 个自动化测试。模拟盘结果样本量小，尚无定论。",
      },
    },
    videos: {
      nombre: "AI 自动化视频流水线",
      resumen: "用自创 3D 角色生成 60–75 秒竖屏视频的原型：脚本、配音、场景和渲染。",
      stack: ["Three.js", "Remotion", "Python"],
      alt: "3D 动画视频的三帧画面：一个戴橙色帽子的角色在火车上",
      nota: "封面为该流水线自动生成的视频画面",
      caso: {
        problema: "不花钱购买付费工具，制作竖屏短视频。",
        hice: "一套包含脚本、配音、自创角色 3D 场景和自动渲染的流程。",
        reto: "保持配音、字幕和动画同步。",
        resultado: "首个 70 秒完整视频已从头到尾自动生成；尚未发布，细节仍需打磨。",
      },
    },
  },
  tambien: [
    "个人网页日程（私有）：用 Next.js、Prisma 和 Supabase 实现日历、习惯和回忆；105 个测试。",
    "用 Ollama 运行本地 AI：在自己电脑上运行 3B 和 7B 的 Qwen 模型，并用 Modelfile 设定角色。",
    "此刻的地球：展示 NASA 事件（EONET API）的地图，黑客松练习项目。",
  ],
};

export default zh;
