import type { SectionKey, UILang } from '../types/resume';

export interface SectionAnatomyTip {
  title: string;
  goldenRule: string;
  bullets: string[];
  avoid?: string;
}

export const SECTION_ANATOMY_TIPS: Record<UILang, Record<SectionKey | 'basics', SectionAnatomyTip>> = {
  zh: {
    basics: {
      title: '页眉与个人信息（顶部 10% 黄金入口）',
      goldenRule: '让 HR 1 秒记住你是谁、应聘什么、怎么联系你，联系栏控制在 1–2 行内。',
      bullets: [
        '求职意向建议与目标岗位 JD 名称完全一致；应届生可标毕业届次与到岗时间（如 2027届 / 可随时到岗）。',
        '手机号推荐用 3-4-4 分段（138-0013-8000），HR 拨号不易看串行；邮箱避免纯数字长串 QQ 邮箱。',
        '外链（GitHub/作品集）在导出 PDF 中会自动转为可点击超链接，用短域名展示更清爽。',
        '照片原则：互联网技术/外企通常可取消勾选隐藏；管培/法务/金融/国企建议放纯色背景正装微笑照。',
      ],
    },
    summary: {
      title: '个人核心优势 / 简介（社招 3 句话公式）',
      goldenRule: '适合社招、跨行转型者；应届生建议在底部直接隐藏「自我评价」，把空间留给经历！',
      bullets: [
        '定位句：行业领域 + 年限 + 核心岗位能力（解决“你是谁”）。',
        '战绩句：挑最硬核的 1–2 个量化成果（解决“你有多强”）。',
        '能力/范围句：核心工具方法论、业务体量或带团队经验（解决“能扛多大摊子”）。',
      ],
      avoid: '避坑：切忌写“性格开朗、学习能力强、吃苦耐劳、热爱团队”等无数据支撑的空话。',
    },
    internship: {
      title: '工作 / 实习经历（按时间倒序 · 近详远略）',
      goldenRule: '黄金公式：【核心主题词】+ 强动词 + 关键动作/难点 + 量化结果；每条只加粗 1–2 处核心结论或数字。',
      bullets: [
        '若公司名气不大，可在公司名后用括号补充 6–10 字说明赛道与规模，如“XX科技（B轮·跨境SaaS）”。',
        '可用「一句话职责定位」交代业务范围、管理预算或汇报对象，帮面试官快速建立上下文。',
        '同家公司有晋升时，把晋升前后时间段拆开或注明职级变化，直观体现成长速度。',
      ],
      avoid: '避坑：不要写成流水账职责清单；支持用 **加粗** 突出 10%–15% 重点数据，切勿整段加粗。',
    },
    projects: {
      title: '项目经历（四段式细颗粒度写法）',
      goldenRule: '标题角色 → 项目背景规模（1句）→ 个人独立职责与难点（2–3条）→ Before→After 最终结果。',
      bullets: [
        '应届生无足够实习或跨周期大项目时单列；社招若工作经历里已写透，不要重复注水。',
        '重点写你在项目里做了什么技术/业务选型、解决了什么棘手问题——这是面试官深挖的核心素材。',
      ],
      avoid: '避坑：千万别写“我们团队做了……”，必须明确你个人独立承担的部分。',
    },
    skills: {
      title: '专业技能（HR 与 ATS 关键词扫描区）',
      goldenRule: '分维度列出 3–5 行（专业技能 / 工具软件 / 语言能力），关键词尽量与目标 JD 叫法一致。',
      bullets: [
        '熟练度诚实分级：「精通」代表能讲清底层原理（写了面试必往死里问）；日常高频用写「熟练」；做过 Demo 写「了解」。',
        '语言写清证书或可作为工作语言（如 CET-6 580 / 雅思 7.5，可流畅读写英文材料）。',
      ],
    },
    education: {
      title: '教育背景（时间倒序 · 最高学历在前）',
      goldenRule: '校招/应届生放黄金前 1/3 区；社招 3 年以上建议放到技能之后并精简课程。',
      bullets: [
        'GPA 较高（如 3.6/4.0）或排名前 20% 再写成绩；成绩一般直接省略不写。',
        '核心课程只挑 4–6 门与目标岗位强相关的专业课（别写体育、思政课）。',
      ],
    },
    campus: {
      title: '校园经历与附加加分项（宁缺毋滥）',
      goldenRule: '放在简历底部拉高“天花板”或制造记忆点，只放有含金量、能证明能力的内容。',
      bullets: [
        '优先放高权重证书（CPA/CFA/法考/PMP/高分语言）、省级以上竞赛名次与个人角色、论文顺位或带数据开源/自媒体成果。',
      ],
      avoid: '避坑：与岗位无关的普通证书（如驾照、基础计算机二级，除非岗位要求）建议省略。',
    },
  },
  en: {
    basics: {
      title: 'Header & Contact (Top 10% Golden Entry)',
      goldenRule: 'Let recruiters identify who you are, target role, and contact info in 1 second across 1–2 lines.',
      bullets: [
        'Match Target Role wording directly to the JD; include graduation class or availability.',
        'Format mobile numbers cleanly (e.g., 138-0013-8000) and use a professional email address.',
        'URLs (GitHub / Portfolio) render as clickable links inside your exported PDF.',
      ],
    },
    summary: {
      title: 'Core Highlights / Summary (3-Sentence Formula)',
      goldenRule: 'Great for experienced hires & career switchers; interns can hide Summary to give more room to Experience/Projects.',
      bullets: [
        'Positioning: Domain + Years/Stage + Core Capability.',
        'Track Record: 1–2 hardest quantified outcomes.',
        'Scope & Toolkit: Core tools, scale, or leadership experience.',
      ],
      avoid: 'Avoid generic fluff like "hardworking team player, fast learner" without proof.',
    },
    internship: {
      title: 'Experience (Reverse Chronological · Recent Detailed)',
      goldenRule: 'Formula: [Topic Tag] + Strong Verb + Key Action/Challenge + Quantified Result; bold only 1–2 key metrics per bullet.',
      bullets: [
        'For lesser-known firms, add a brief parenthetical on stage/sector (e.g., Acme Tech (Series B · SaaS)).',
        'Use the optional One-Line Scope field to clarify team size, budget, or business ownership.',
      ],
      avoid: 'Avoid passive job descriptions; use **bold** sparingly (10%–15% of text).',
    },
    projects: {
      title: 'Projects (4-Part High-Granularity Structure)',
      goldenRule: 'Title & Role → Context/Scale (1 line) → Your Individual Ownership & Hard Problems → Before→After Result.',
      bullets: [
        'Spotlight key trade-offs, tools chosen, and obstacles solved — interviewers probe these deeply.',
      ],
      avoid: 'Avoid "our team built..." — clearly isolate what YOU owned and delivered.',
    },
    skills: {
      title: 'Skills (ATS & Recruiter Scan Zone)',
      goldenRule: 'Group into 3–5 crisp lines (Technical / Tools / Languages) aligned with target JD keywords.',
      bullets: [
        'Be honest with proficiency: reserve "Expert" only for topics you can defend under deep questioning.',
      ],
    },
    education: {
      title: 'Education (Reverse Chronological)',
      goldenRule: 'Top 1/3 placement for students/grads; move lower and trim coursework once you have 3+ years full-time experience.',
      bullets: [
        'Include GPA/rank only when strong; list only 4–6 job-relevant core courses.',
      ],
    },
    campus: {
      title: 'Leadership, Awards & Extras (Quality Over Quantity)',
      goldenRule: 'Keep only high-signal credentials, ranked competitions, publications, or quantified side projects.',
      bullets: [
        'Specify competition level, ranking %, and your exact role (e.g., Team Lead, 1st Prize).',
      ],
    },
  },
};

export const QUANTIFY_DIMENSIONS: Record<UILang, Array<{ label: string; examples: string }>> = {
  zh: [
    { label: '营收 / 转化', examples: 'GMV 提升 18%、续费率 41%→53%、转化率 +12%、线索数 600+' },
    { label: '效率 / 成本', examples: '耗时从 2.8s 降至 1.5s、对账省时 40%、每月节省人力 420 小时' },
    { label: '质量 / 稳定', examples: '报错率下降 40%、可用性达 99.99%、一次复核通过率 95%' },
    { label: '规模 / 体量', examples: '覆盖 25 家公司、核查 40+ 份合同、服务 200+ 用户、协调 90+ 候选人' },
    { label: '0 到 1 沉淀', examples: '搭建智能排课/模板规范/SOP，被 3 个团队或 60+ 新人复用' },
  ],
  en: [
    { label: 'Revenue / Conversion', examples: '+18% GMV, renewal rate 41%→53%, +12% signup conversion' },
    { label: 'Speed / Cost', examples: 'Load time 2.8s→1.5s, 40% faster reconciliation, saved ~2 hrs/week' },
    { label: 'Quality / Reliability', examples: '40% fewer validation errors, 99.9% uptime, 95% first-pass review' },
    { label: 'Scale / Volume', examples: '25 companies tracked, 40+ contracts reviewed, 200+ beta users' },
    { label: '0-to-1 Systems', examples: 'Built reusable component library / SOP adopted across 3 teams' },
  ],
};

export const PRE_EXPORT_CHECKLIST: Record<
  UILang,
  Array<{ id: string; title: string; detail: string; isSoulQuestion?: boolean }>
> = {
  zh: [
    {
      id: 'format',
      title: '1. 导出格式与页数',
      detail: '确认打印弹窗选择「另存为 PDF」且纸张为 A4；实习/社招首份简历尽量控制在 1 页内。',
    },
    {
      id: 'filename',
      title: '2. 规范文件命名',
      detail: '确认文件名包含「姓名-岗位-学校/经验」，方便 HR 在文件夹中检索。',
    },
    {
      id: 'typos',
      title: '3. 错别字与标点细节',
      detail: '检查是否有中英文逗号混用、专有名词大小写错误（如 React / SQL / Excel），中英文数字间留空格更美观。',
    },
    {
      id: 'timeline',
      title: '4. 时间线无缝核对',
      detail: '核对教育与工作/实习起止年月均已按时间倒序且无前后矛盾。',
    },
    {
      id: 'soul',
      title: '5. 灵魂一问（含金量检验）',
      detail: '如果把简历上的公司名和学校名全部遮住，光看文字描述，是否依然能看出你是个能解决问题的专业人士？',
      isSoulQuestion: true,
    },
  ],
  en: [
    {
      id: 'format',
      title: '1. PDF Format & Single Page',
      detail: 'Select "Save as PDF" with A4 paper size in the print dialog; keep resume crisp on 1 page.',
    },
    {
      id: 'filename',
      title: '2. Clean Filename',
      detail: 'Ensure the PDF filename clearly includes Name, Role, and School/Level.',
    },
    {
      id: 'typos',
      title: '3. Spelling & Punctuation',
      detail: 'Check for consistent punctuation, exact tool capitalization (React, SQL, Excel), and zero typos.',
    },
    {
      id: 'timeline',
      title: '4. Timeline Consistency',
      detail: 'Verify all education and experience dates are in reverse chronological order with no contradictions.',
    },
    {
      id: 'soul',
      title: '5. The Litmus Test',
      detail: 'If you hid every school and company name, would your bullets alone still prove you are a capable problem-solver?',
      isSoulQuestion: true,
    },
  ],
};
