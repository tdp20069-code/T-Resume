import { getRecommendedSectionTitles } from './majorGuides';
import type {
  CareerStage,
  OnboardingOptions,
  ResumeData,
  ResumeLang,
  RoleTrack,
  SectionKey,
} from '../types/resume';

export function makeId(prefix = 'id'): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

interface TrackSamplePack {
  targetRole: string;
  schoolBrief: string;
  major: string;
  eduHighlights: string;
  internship: { company: string; role: string; location: string; bullets: string[] };
  projects: Array<{ name: string; role: string; techOrContext: string; bullets: string[] }>;
  campus: { organization: string; role: string; bullets: string[] };
  skills: Array<{ category: string; items: string }>;
  summary: string;
}

const SAMPLE_PACKS: Record<ResumeLang, Record<RoleTrack, TrackSamplePack>> = {
  zh: {
    tech: {
      targetRole: '前端开发实习生（可实习 4 个月以上）',
      schoolBrief: '2027届本科 · 软件工程',
      major: '软件工程（本科）',
      eduHighlights: '主修：数据结构与算法、计算机网络、Web 前端工程；校二等奖学金',
      internship: {
        company: '星图校园科技团队',
        role: 'Web 前端开发实习生',
        location: '上海',
        bullets: [
          '使用 React + TypeScript 重构活动报名表单组件，将表单校验报错率降低 40%，覆盖 3 个核心业务页。',
          '排查并优化首页首屏图片与静态资源懒加载策略，将页面平均加载时间从 2.8s 缩短至 1.6s。',
          '配合后端联调 RESTful 接口并编写统一错误处理封装，减少重复胶水代码约 25%。',
        ],
      },
      projects: [
        {
          name: '校园课程评价与选课辅助平台',
          role: '前端负责人',
          techOrContext: 'React · Tailwind CSS · Vite',
          bullets: [
            '独立设计并实现课程多维筛选、关键词搜索与收藏夹本地持久化模块，支持 1,200+ 条课程数据毫秒级过滤。',
            '封装响应式移动端适配布局与骨架屏组件，在 200+ 名本校同学内测中获得 92% 流畅度好评。',
          ],
        },
        {
          name: '个人 Markdown 笔记与简历导出工具',
          role: '独立开发者',
          techOrContext: 'TypeScript · HTML5 Print',
          bullets: [
            '实现实时分栏预览与 A4 分页预警功能，支持一键导出文本可选中的标准矢量 PDF。',
          ],
        },
      ],
      campus: {
        organization: 'ACM 算法与开源社团',
        role: '前端技术部骨干',
        bullets: [
          '组织 4 期新生 Git 与网页入门工作坊，累计制作 2 套讲义模板并指导 60+ 名大一同学完成首个个人主页。',
        ],
      },
      skills: [
        { category: '前端与语言', items: '熟练使用 HTML5 / CSS3 / TypeScript / React；了解 Node.js、Git 工作流' },
        { category: '语言与证书', items: 'CET-6 (552)，具备流畅英文技术文档阅读能力；计算机二级' },
      ],
      summary: '软件工程大三在读，具备扎实计算机基础与完整 React 项目落地经验；自驱力强，每周可稳定出勤 4–5 天，可尽快到岗并持续实习 4–6 个月。',
    },
    product: {
      targetRole: '产品经理实习生（可实习 4 个月以上）',
      schoolBrief: '2027届本科 · 信息管理与信息系统',
      major: '信息管理与信息系统（本科）',
      eduHighlights: '主修：人机交互、产品需求分析、数据库系统、统计学；院级优秀学生',
      internship: {
        company: '青橙在线教育科技',
        role: '产品助理实习生',
        location: '杭州',
        bullets: [
          '参与新生学习打卡小程序改版，访谈 18 名核心用户并输出痛点清单，推动简化打卡路径 2 步，次日留存提升 8%。',
          '独立撰写 3 份功能 PRD 文档及 Figma 低保真原型，协调研发与设计完成版本按期上线。',
          '每周基于 SQL 与 Excel 追踪核心漏斗转化数据，定位注册流失节点并提出 4 项文案优化建议。',
        ],
      },
      projects: [
        {
          name: '大学生实习简历零门槛生成工具（个人策划）',
          role: '产品设计与发起人',
          techOrContext: 'Figma · 用户访谈 · 数据闭环',
          bullets: [
            '调研 25 名大二/大三首次找实习同学，提炼“空白恐惧+排版易乱”核心痛点，设计 3 步填空式引导流程。',
            '制定模板防溢出单页规则与 STAR 提示结构，验证组内 10 名新手首份简历生成耗时平均缩短至 18 分钟。',
          ],
        },
      ],
      campus: {
        organization: '第十四届全国大学生电子商务“创新、创意及创业”挑战赛',
        role: '队长（校赛一等奖）',
        bullets: [
          '统筹 4 人团队完成校园闲置流转商业企划书与 MVP 原型验证，在 40 余支校内队伍中脱颖而出获得一等奖。',
        ],
      },
      skills: [
        { category: '产品与数据工具', items: '熟练使用 Figma / Axure 绘制原型、XMind 梳理流程；掌握 SQL 基础查询与 Excel 数据透视' },
        { category: '通用与语言', items: 'CET-6 (568)，具备良好的跨团队沟通与结构化文档写作能力' },
      ],
      summary: '对用户体验与效率工具有强烈好奇心，擅长从定性访谈与定量漏斗中定位真问题；每周可实习 4–5 天，可随时到岗。',
    },
    operations: {
      targetRole: '互联网运营实习生（内容 / 活动增长方向）',
      schoolBrief: '2027届本科 · 市场营销',
      major: '市场营销（本科）',
      eduHighlights: '主修：消费者行为学、新媒体营销、市场调研与数据分析；二等学业奖学金',
      internship: {
        company: '微光校园新媒体工作室',
        role: '内容与活动运营实习生',
        location: '北京',
        bullets: [
          '负责校招求职专栏公众号与小红书日更，策划 6 篇干货图文，单篇最高阅读 1.8 万+、累计新增精准粉丝 1,400+。',
          '统筹“秋招简历门诊”线上社群裂变活动，设计阶梯邀请海报并优化入群引导话术，实现 3 天拉新 620 人。',
          '建立内容选题复盘表，按标题/封面/发布时间拆解点击率数据，使专栏平均打开率提升 22%。',
        ],
      },
      projects: [
        {
          name: '高校春招求职指南专题策划',
          role: '主策划与文案',
          techOrContext: '小红书 · 社群运营 · 秀米排版',
          bullets: [
            '联合 5 位往届优秀学长学姐采集真实面经，搭建模块化模板库，专题分享转化率达 14.5%。',
          ],
        },
      ],
      campus: {
        organization: '校青年传媒中心',
        role: '新媒体运营部部长',
        bullets: [
          '带领 12 人团队运营校园官方账号，建立审核排班规范，全年产出 3 篇 10w+ 校园热点推文。',
        ],
      },
      skills: [
        { category: '运营与设计', items: '熟练使用秀米、剪映、Canva 可画及创客贴；熟悉小红书/公众号爆款拆解与社群SOP' },
        { category: '数据与办公', items: '熟练运用 Excel (VLOOKUP/透视表) 做活动复盘；CET-6' },
      ],
      summary: '网感敏锐、执行落地强，习惯用数据复盘代替拍脑袋决策；每周可出勤 4 天以上，持续实习 3–6 个月。',
    },
    design: {
      targetRole: 'UI/UX 设计实习生（附作品集）',
      schoolBrief: '2027届本科 · 视觉传达与数字媒体',
      major: '数字媒体艺术（本科）',
      eduHighlights: '主修：界面设计基础、交互设计原理、信息可视化、设计心理学',
      internship: {
        company: '轻舟数字体验实验室',
        role: 'UI 设计实习生',
        location: '深圳',
        bullets: [
          '协助搭建移动端工具 App 基础组件库，规范 18 个通用按钮/表单/弹窗组件，减少开发走查还原返工约 30%。',
          '参与 2 期运营专题活动页视觉设计，输出主 KV 与适配多尺寸切图规范，确保如期上线。',
        ],
      },
      projects: [
        {
          name: '极简多端简历工具 UI/UX 全案重设计',
          role: '独立设计师',
          techOrContext: 'Figma · Design System · 可用性测试',
          bullets: [
            '针对新手排版焦虑设计“左表单右 A4 实时预览”工作台，通过克制色阶与字号层级提升信息扫描效率。',
            '完成桌面端与移动端 24 张高保真页面及交互原型，并组织 6 名同学进行走查迭代 2 轮。',
          ],
        },
      ],
      campus: {
        organization: '全国大学生广告艺术大赛',
        role: '主创设计（省级二等奖）',
        bullets: [
          '负责品牌视觉系统设计与动态海报输出，作品在全省赛区评审中获二等奖。',
        ],
      },
      skills: [
        { category: '设计软件', items: '精通 Figma、Photoshop、Illustrator；了解 Sketch 与基础动效工具' },
        { category: '专业能力', items: '具备规范的组件化思维、网页响应式栅格意识及基础 HTML/CSS 认知' },
      ],
      summary: '审美在线且注重功能可用性，能顺畅对接研发实现设计还原；附件附有完整作品集，可尽快到岗实习 4 个月以上。',
    },
    general: {
      targetRole: '职能 / 综合管理实习生（可实习 4 个月以上）',
      schoolBrief: '2027届本科 · 工商管理',
      major: '工商管理（本科）',
      eduHighlights: '主修：管理学原理、组织行为学、企业战略、办公自动化与数据分析',
      internship: {
        company: '远景咨询服务有限公司',
        role: '项目支持 / HR 实习生',
        location: '上海',
        bullets: [
          '协助推进校园招聘简历初筛与面试排期，累计沟通协调 90+ 位候选人与 8 位面试官，实现面试准时率 98%。',
          '优化部门周报收集与会议纪要模板，用多维表格自动化汇总各小组进度，每周节省整理耗时约 2 小时。',
        ],
      },
      projects: [
        {
          name: '校园大型双选会雇主接待与动线优化项目',
          role: '现场统筹副组长',
          techOrContext: '跨部门协调 · 应急预案 · 问卷复盘',
          bullets: [
            '统筹 35 家参会企业签到、物料分发及 20 名志愿者排班，赛后收集企业满意度问卷评分达 4.8/5.0。',
          ],
        },
      ],
      campus: {
        organization: '学院团委学生会',
        role: '办公室主任',
        bullets: [
          '负责跨部门活动预算审批、物资台账管理与年度工作总结汇编，服务全院 600+ 名学生。',
        ],
      },
      skills: [
        { category: '办公与协作', items: '精通 Word 公文排版、Excel 函数与数据透视、PPT 汇报制作、飞书多维表格' },
        { category: '语言与素质', items: 'CET-6 (545)，普通话二级甲等；细心严谨、抗压与多任务推进能力强' },
      ],
      summary: '做事条理清晰、响应迅速，具备出色的跨团队沟通协调与文档沉淀能力；每周可出勤 4–5 天，能长期稳定实习。',
    },
    law: {
      targetRole: '律所非诉 / 诉讼实习生（可实习 3 个月以上）',
      schoolBrief: '2027届法学本科 · 已过法考客观题',
      major: '法学（本科）',
      eduHighlights: '主修：民法总论、商法、公司法、民事诉讼法、法律检索与文书写作；法学院一等奖学金',
      internship: {
        company: '海润天睿律师事务所（公司业务部）',
        role: '法律实习生',
        location: '上海',
        bullets: [
          '参与某制造业并购项目法律尽职调查，核查 40+ 份重大采购与租赁合同，梳理权属瑕疵与违约风险清单 1 份。',
          '使用威科先行、北大法宝检索“股权回购与对赌效力”相关案例 25 篇，撰写 6,000 字类案检索备忘录供合伙人参考。',
          '协助起草并中英双语校对保密协议（NDA）、律师函及股东会决议等法律文书 12 份，确保条款引用准确。',
        ],
      },
      projects: [
        {
          name: 'Jessup 国际法模拟法庭竞赛（校代表队）',
          role: '书状撰写与庭辩成员',
          techOrContext: '全英文书状 · Westlaw / LexisNexis',
          bullets: [
            '独立承担申请人方第 2 诉求的英文书状撰写，检索引用 ICJ 判例与国际条约 30+ 处，获国内赛区最佳书状前 20%。',
          ],
        },
        {
          name: '“公司人格否认裁判尺度”类案检索研究报告',
          role: '第一作者（学年论文优秀奖）',
          techOrContext: '裁判文书网 · 实证统计',
          bullets: [
            '整理近 3 年 120 份商事终审判决，提炼 5 项法院核心认定要素并输出可视化案例矩阵。',
          ],
        },
      ],
      campus: {
        organization: '学院法律援助中心（法律诊所）',
        role: '公益咨询志愿者',
        bullets: [
          '累计接待校内外劳动争议与租房纠纷咨询 30+ 人次，撰写咨询笔录并协助草拟起诉状与证据清单 8 套。',
        ],
      },
      skills: [
        { category: '法律资质', items: '已通过国家统一法律职业资格考试客观题（备考主观题中）' },
        { category: '检索与语言', items: '熟练使用威科先行、北大法宝、Westlaw、裁判文书网；CET-6 (586)，具备英文合同审阅能力' },
      ],
      summary: '法学专业功底扎实，具备严格的证据意识与中英双语法律文书撰写基础；细致严谨、抗压能力强，每周可稳定出勤 4–5 天。',
    },
    accounting: {
      targetRole: '审计实习生 / 财务分析实习生',
      schoolBrief: '2027届会计学本科 · CPA 已过 2 科',
      major: '会计学（本科）',
      eduHighlights: '主修：中级财务会计、审计学、税法、财务管理、成本会计；专业排名前 10%',
      internship: {
        company: '立信会计师事务所（审计业务一部）',
        role: '审计实习生',
        location: '上海',
        bullets: [
          '协助完成某拟IPO科技企业年报审计，独立编制货币资金、应收账款、预付账款等科目审计底稿 18 份。',
          '执行大额银行流水与采购发票抽凭测试 120+ 笔，跟进银行及往来款函证寄发、回函核对与替代测试工作。',
          '使用 Excel VLOOKUP 与数据透视表核对账龄表与序时账差异，使往来账项核对耗时缩短约 40%。',
        ],
      },
      projects: [
        {
          name: '某制造业上市公司年报舞弊识别与财务分析实训',
          role: '财务分析组长',
          techOrContext: '巨潮资讯 · Excel 财务模型 · 杜邦分析',
          bullets: [
            '对比分析近 5 年毛利率、存货周转率及经营性现金流匹配度，定位 3 项异常关联交易信号并输出 20 页分析报告。',
          ],
        },
        {
          name: '用友 U8 / SAP 企业 ERP 沙盘财务核算实训',
          role: '总账会计岗位',
          techOrContext: '凭证填制 · 月末结账 · 三大报表编制',
          bullets: [
            '完成模拟企业全月 60+ 笔采购、销售及薪酬业务账务处理与试算平衡，资产负债表一次性平账通过。',
          ],
        },
      ],
      campus: {
        organization: '全国大学生财会职业能力大赛',
        role: '主力队员（华东赛区二等奖）',
        bullets: [
          '负责智能财税申报与管理会计预算编制模块，在 80 余支高校队伍中取得赛区二等奖。',
        ],
      },
      skills: [
        { category: '财会证书', items: 'CPA 已通过《会计》《审计》2 科；持有初级会计专业技术资格证书' },
        { category: '工具与语言', items: '精通 Excel（透视表、VLOOKUP、SUMIFS）；熟悉用友 U8、金蝶、SAP 基础操作；CET-6 (558)' },
      ],
      summary: '会计与审计基础扎实，对数字极度敏感，能快速上手审计底稿编制与多表核对；每周可实习 4–5 天，适应高强度出差与忙季节奏。',
    },
    finance: {
      targetRole: '券商行研实习生 / 银行投行部实习生',
      schoolBrief: '2027届金融学本科 · CFA 一级候选人',
      major: '金融学（本科）',
      eduHighlights: '主修：公司金融、投资学、财务报表分析、计量经济学、衍生金融工具；校一等奖学金',
      internship: {
        company: '华泰联合研究部（新能源小组）',
        role: '行业研究实习生',
        location: '北京',
        bullets: [
          '使用 Wind、Choice 每日追踪锂电与储能产业链中游价格及装机量数据，维护覆盖 25 家重点公司的指标数据库。',
          '协助搭建可比公司估值表（PE/EV-EBITDA）与 DCF 敏感性测算模型，支持撰写 2 篇 30 页+ 行业深度报告。',
          '整理上市公司业绩会及专家访谈纪要 14 篇，提炼核心边际变化与超预期点供首席分析师晨会汇报。',
        ],
      },
      projects: [
        {
          name: '中国新能源汽车出海供应链深度研究与估值案例',
          role: '核心研究员',
          techOrContext: 'Wind · DCF 估值 · Python 数据清洗',
          bullets: [
            '爬取并清洗近 4 年海关出口及关税政策数据，测算龙头企业海外毛利率弹性并完成估值定价演示。',
          ],
        },
      ],
      campus: {
        organization: 'CFA 协会全球投资分析大赛（校内选拔）',
        role: '财务建模负责人（校赛优胜奖）',
        bullets: [
          '独立完成标的上市公司三张表配平与自由现金流折现预测，撰写全英文估值章节 12 页。',
        ],
      },
      skills: [
        { category: '金融资质', items: 'CFA Level I 备考中；已通过证券从业资格、基金从业资格考试' },
        { category: '数据与建模', items: '熟练使用 Wind、Choice、Excel 三表/DCF 建模；掌握 Python (Pandas)、Stata 实证分析；CET-6 (575)' },
      ],
      summary: '具备扎实的公司金融与财务建模训练，擅长从高频产业数据中提炼投资逻辑；每周可出勤 4–5 天，持续实习 4 个月以上。',
    },
  },
  en: {
    tech: {
      targetRole: 'Software Engineering Intern (Available 4+ Months)',
      schoolBrief: 'B.S. in Software Engineering, Class of 2027',
      major: 'B.S. in Software Engineering',
      eduHighlights: 'Coursework: Data Structures & Algorithms, Computer Networks, Web Engineering; Merit Scholarship',
      internship: {
        company: 'StarMap Campus Tech',
        role: 'Frontend Engineering Intern',
        location: 'Shanghai',
        bullets: [
          'Refactored registration form components using React and TypeScript across 3 core pages, reducing validation error rates by 40%.',
          'Implemented lazy loading for homepage images and static chunks, cutting average initial load time from 2.8s to 1.6s.',
          'Integrated RESTful APIs with centralized error handling wrappers, eliminating ~25% duplicate request boilerplate.',
        ],
      },
      projects: [
        {
          name: 'Campus Course Review & Selection Assistant',
          role: 'Frontend Lead',
          techOrContext: 'React · TypeScript · Tailwind CSS',
          bullets: [
            'Built multi-criteria filtering, instant keyword search, and local bookmarking supporting 1,200+ course records with zero lag.',
            'Designed responsive mobile views and skeleton loaders, receiving a 92% usability rating across 200+ student beta testers.',
          ],
        },
        {
          name: 'Local-First Bilingual Resume Builder',
          role: 'Solo Developer',
          techOrContext: 'Vite · CSS Print Engine',
          bullets: [
            'Engineered a live A4 preview with single-page overflow detection and crisp ATS-compatible vector PDF export.',
          ],
        },
      ],
      campus: {
        organization: 'University ACM & Open Source Club',
        role: 'Web Track Mentor',
        bullets: [
          'Hosted 4 beginner Git and HTML/CSS workshops, authoring starter templates that helped 60+ freshmen ship their first portfolio site.',
        ],
      },
      skills: [
        { category: 'Languages & Frameworks', items: 'TypeScript, JavaScript, React, HTML5/CSS3, Python; familiar with Node.js & Git' },
        { category: 'Languages & Certs', items: 'Fluent Mandarin, CET-6 (552) / Strong technical English reading & writing' },
      ],
      summary: 'Junior Software Engineering student with hands-on React/TypeScript project delivery and strong CS fundamentals. Available 4–5 days/week for a 4–6 month internship.',
    },
    product: {
      targetRole: 'Product Management Intern (Available 4+ Months)',
      schoolBrief: 'B.S. in Information Systems, Class of 2027',
      major: 'B.S. in Management Information Systems',
      eduHighlights: 'Coursework: Human-Computer Interaction, Product Design, Database Systems, Applied Statistics',
      internship: {
        company: 'QingCheng EdTech',
        role: 'Product Manager Intern',
        location: 'Hangzhou',
        bullets: [
          'Interviewed 18 active learners to redesign the daily check-in flow, removing 2 redundant steps and lifting D1 retention by 8%.',
          'Authored 3 feature PRDs with Figma wireframes and partnered with engineering and QA to ship releases on schedule.',
          'Tracked weekly onboarding funnel conversion via SQL and Excel, proposing 4 copy updates that improved signup completion.',
        ],
      },
      projects: [
        {
          name: 'Zero-Friction Intern Resume Builder (Product Case)',
          role: 'Product Designer & Initiator',
          techOrContext: 'Figma · User Research · Funnel Design',
          bullets: [
            'Surveyed 25 first-time internship applicants to solve blank-page anxiety via a guided 3-step onboarding flow.',
            'Defined single-page density presets and STAR prompts, cutting first-resume completion time to an average of 18 minutes.',
          ],
        },
      ],
      campus: {
        organization: 'National College E-Commerce Innovation Competition',
        role: 'Team Captain (1st Prize, Campus Round)',
        bullets: [
          'Led a 4-member team to validate a campus reuse marketplace proposal and MVP prototype, ranking 1st out of 40+ teams.',
        ],
      },
      skills: [
        { category: 'Product & Analytics', items: 'Figma, Axure, XMind, SQL (joins & aggregations), Excel PivotTables' },
        { category: 'Communication', items: 'CET-6 (568), structured PRD writing and cross-functional stakeholder alignment' },
      ],
      summary: 'Product-minded junior passionate about user-friendly workflows and data-informed iteration. Available 4–5 days/week immediately.',
    },
    operations: {
      targetRole: 'Operations & Growth Intern (Content / Campaigns)',
      schoolBrief: 'B.S. in Marketing, Class of 2027',
      major: 'B.S. in Marketing',
      eduHighlights: 'Coursework: Consumer Behavior, Digital Marketing, Market Research & Analytics; Merit Scholarship',
      internship: {
        company: 'Glimmer Campus Media Studio',
        role: 'Content & Growth Operations Intern',
        location: 'Beijing',
        bullets: [
          'Managed daily posts for campus career channels, producing 6 guides that reached 18K+ views and added 1,400+ targeted followers.',
          'Executed a 3-day referral campaign for an online resume clinic, optimizing invite posters to acquire 620 new community members.',
          'Built a weekly post performance tracker by hook and cover style, lifting average click-through rate by 22%.',
        ],
      },
      projects: [
        {
          name: 'Spring Internship Prep Content Series',
          role: 'Campaign Lead',
          techOrContext: 'Social Media · Community SOP · Copywriting',
          bullets: [
            'Curated real interview notes from 5 senior mentors into a structured starter kit, achieving a 14.5% share conversion rate.',
          ],
        },
      ],
      campus: {
        organization: 'University Student Media Center',
        role: 'Head of Social Operations',
        bullets: [
          'Directed a 12-person editorial team with standardized review schedules, shipping 3 viral campus stories (100K+ reads).',
        ],
      },
      skills: [
        { category: 'Content & Growth', items: 'Copywriting, Canva, CapCut, community lifecycle SOPs, A/B headline testing' },
        { category: 'Data & Tools', items: 'Excel (VLOOKUP, PivotTables), Notion, survey analytics; CET-6' },
      ],
      summary: 'Data-driven operations junior skilled at turning user insights into engaging campaigns. Available 4+ days/week for 3–6 months.',
    },
    design: {
      targetRole: 'UI/UX Design Intern (Portfolio Attached)',
      schoolBrief: 'B.A. in Digital Media Art, Class of 2027',
      major: 'B.A. in Digital Media Art',
      eduHighlights: 'Coursework: UI Foundations, Interaction Design, Information Visualization, Design Psychology',
      internship: {
        company: 'LightBoat Digital Experience Lab',
        role: 'UI Design Intern',
        location: 'Shenzhen',
        bullets: [
          'Standardized 18 reusable buttons, form fields, and modal components in Figma, reducing dev-design QA rework by ~30%.',
          'Delivered responsive campaign landing visuals and multi-resolution asset specs on time for 2 major product releases.',
        ],
      },
      projects: [
        {
          name: 'Cross-Platform Resume Studio UI/UX Redesign',
          role: 'Lead Designer',
          techOrContext: 'Figma · Design System · Usability Testing',
          bullets: [
            'Crafted a calm split-screen editor with live A4 preview to eliminate formatting anxiety for first-time job seekers.',
            'Produced 24 high-fidelity desktop/mobile screens and ran 2 rounds of usability testing with 6 students.',
          ],
        },
      ],
      campus: {
        organization: 'National College Advertising & Design Competition',
        role: 'Lead Visual Designer (2nd Prize, Provincial)',
        bullets: [
          'Created the brand identity system and motion posters, winning 2nd Prize across regional university entries.',
        ],
      },
      skills: [
        { category: 'Design Tools', items: 'Figma, Adobe Photoshop, Illustrator, After Effects basics' },
        { category: 'Capabilities', items: 'Design systems, responsive grids, interactive prototyping, basic HTML/CSS literacy' },
      ],
      summary: 'Detail-oriented UI/UX junior balancing clean visual hierarchy with developer-friendly specs. Portfolio available; ready to start immediately.',
    },
    general: {
      targetRole: 'Operations / HR / Management Intern',
      schoolBrief: 'B.B.A. in Business Administration, Class of 2027',
      major: 'B.B.A. in Business Administration',
      eduHighlights: 'Coursework: Principles of Management, Organizational Behavior, Business Analytics',
      internship: {
        company: 'Horizon Consulting Services',
        role: 'Project Support & HR Intern',
        location: 'Shanghai',
        bullets: [
          'Screened campus resumes and coordinated schedules for 90+ candidates and 8 interviewers, maintaining a 98% on-time rate.',
          'Streamlined weekly progress trackers with automated spreadsheets, saving ~2 hours of manual consolidation per week.',
        ],
      },
      projects: [
        {
          name: 'University Spring Career Fair Logistics Lead',
          role: 'Deputy Coordinator',
          techOrContext: 'Stakeholder Coordination · Contingency Planning',
          bullets: [
            'Coordinated booth setup, check-in, and 20 student volunteers for 35 employers, achieving a 4.8/5.0 satisfaction score.',
          ],
        },
      ],
      campus: {
        organization: 'School Student Union Office',
        role: 'Director of Operations',
        bullets: [
          'Managed event budgets, asset inventories, and annual reports supporting 600+ students across 6 departments.',
        ],
      },
      skills: [
        { category: 'Office & Workflow', items: 'Excel (PivotTables, VLOOKUP), PowerPoint, Word formatting, Notion / Feishu Docs' },
        { category: 'Languages & Soft Skills', items: 'Native Mandarin, CET-6 (545); organized, reliable, strong cross-team coordination' },
      ],
      summary: 'Highly organized business junior experienced in multi-stakeholder coordination and structured documentation. Available 4–5 days/week.',
    },
    law: {
      targetRole: 'Legal Intern (Corporate / Litigation / In-House)',
      schoolBrief: 'LL.B. Candidate, Class of 2027 · PRC Bar Objective Passed',
      major: 'LL.B. in Law',
      eduHighlights: 'Coursework: Civil & Commercial Law, Corporate Law, Civil Procedure, Legal Research & Writing; Merit Scholarship',
      internship: {
        company: 'HaiRun Law Firm (Corporate & M&A Practice)',
        role: 'Summer Legal Intern',
        location: 'Shanghai',
        bullets: [
          'Assisted with legal due diligence for a manufacturing M&A transaction, reviewing 40+ material contracts and flagging title/default risks.',
          'Researched 25 precedent cases on valuation adjustment mechanisms via PKULaw and Westlaw, authoring a 6,000-word research memo.',
          'Drafted and proofread 12 bilingual legal documents including NDAs, demand letters, and board resolutions.',
        ],
      },
      projects: [
        {
          name: 'Philip C. Jessup International Law Moot Court',
          role: 'Memorial Writer & Oralist',
          techOrContext: 'English Memorial · Westlaw / LexisNexis',
          bullets: [
            'Drafted the Applicant memorial for Issue 2 citing 30+ ICJ decisions and treaties, ranking Top 20% for Best Memorial regionally.',
          ],
        },
        {
          name: 'Empirical Study on Piercing the Corporate Veil',
          role: 'Lead Researcher',
          techOrContext: 'Case Analytics · Statutory Matrix',
          bullets: [
            'Analyzed 120 appellate commercial rulings over 3 years, distilling 5 decisive judicial factors into a structured reference matrix.',
          ],
        },
      ],
      campus: {
        organization: 'University Legal Aid Clinic',
        role: 'Student Legal Advisor',
        bullets: [
          'Provided pro bono intake consultations for 30+ labor and tenancy disputes, preparing 8 complete sets of complaints and evidence lists.',
        ],
      },
      skills: [
        { category: 'Bar & Qualifications', items: 'Passed PRC National Unified Legal Profession Qualification Exam (Objective Section)' },
        { category: 'Legal Tools & Languages', items: 'PKULaw, Wolters Kluwer, Westlaw, LexisNexis; CET-6 (586), fluent bilingual contract review' },
      ],
      summary: 'Detail-oriented LL.B. junior with hands-on due diligence, precedent research, and bilingual drafting experience. Available 4–5 days/week.',
    },
    accounting: {
      targetRole: 'Audit Intern / Corporate Finance Intern',
      schoolBrief: 'B.S. in Accounting, Class of 2027 · CPA (2/6 Passed)',
      major: 'B.S. in Accounting',
      eduHighlights: 'Coursework: Intermediate Financial Accounting, Auditing, Tax Law, Corporate Finance; Top 10% GPA',
      internship: {
        company: 'BDO China Shu Lun Pan CPAs (Audit Dept.)',
        role: 'Audit Intern',
        location: 'Shanghai',
        bullets: [
          'Prepared 18 audit workpapers for cash, accounts receivable, and prepayments during a pre-IPO tech client annual audit.',
          'Executed vouching tests across 120+ bank slips and purchase invoices, and managed bank/AR confirmation tracking & alternative procedures.',
          'Reconciled aging schedules against general ledgers using Excel VLOOKUP and PivotTables, cutting reconciliation time by ~40%.',
        ],
      },
      projects: [
        {
          name: 'Listed Manufacturer Financial Fraud & Ratio Analysis Case',
          role: 'Team Lead',
          techOrContext: 'Financial Modeling · DuPont Analysis',
          bullets: [
            'Evaluated 5-year gross margin, inventory turnover, and operating cash flow trends, spotting 3 related-party red flags in a 20-page report.',
          ],
        },
      ],
      campus: {
        organization: 'National College Accounting & Tax Skills Competition',
        role: 'Core Member (2nd Prize, East China)',
        bullets: [
          'Handled tax filing simulations and managerial budgeting modules, placing 2nd out of 80+ regional university teams.',
        ],
      },
      skills: [
        { category: 'Certifications', items: 'CICPA (Passed Accounting & Auditing, 2/6); Junior Accounting Qualification Certificate' },
        { category: 'Tools & Languages', items: 'Excel (PivotTables, VLOOKUP, SUMIFS), SAP, Kingdee / Yonyou ERP; CET-6 (558)' },
      ],
      summary: 'Rigorous accounting junior skilled in audit workpapers, vouching, and spreadsheet reconciliation. Available 4–5 days/week and ready for busy season travel.',
    },
    finance: {
      targetRole: 'Equity Research Intern / Investment Banking Intern',
      schoolBrief: 'B.S. in Finance, Class of 2027 · CFA Level I Candidate',
      major: 'B.S. in Finance',
      eduHighlights: 'Coursework: Corporate Finance, Investments, Financial Statement Analysis, Econometrics; First-Class Scholarship',
      internship: {
        company: 'Huatai Research Institute (Clean Energy Team)',
        role: 'Equity Research Intern',
        location: 'Beijing',
        bullets: [
          'Tracked daily battery & energy storage pricing and shipment metrics via Wind and Choice, maintaining a 25-company sector database.',
          'Built comparable valuation tables (P/E, EV/EBITDA) and DCF sensitivity models supporting 2 in-depth 30+ page sector reports.',
          'Summarized 14 earnings calls and expert interviews, highlighting key margin catalysts for senior analyst morning briefings.',
        ],
      },
      projects: [
        {
          name: 'EV Supply Chain Overseas Expansion Valuation Model',
          role: 'Lead Analyst',
          techOrContext: 'Wind · DCF Valuation · Python',
          bullets: [
            'Cleaned 4-year customs export datasets in Python to model overseas gross-margin elasticity and target valuation ranges.',
          ],
        },
      ],
      campus: {
        organization: 'CFA Institute Research Challenge (Campus Round)',
        role: 'Valuation Lead (Campus Finalist)',
        bullets: [
          'Built a balanced 3-statement forecast and DCF model for a listed consumer company, authoring a 12-page English valuation memo.',
        ],
      },
      skills: [
        { category: 'Certifications', items: 'CFA Level I Candidate; Passed Securities & Fund Qualification Exams' },
        { category: 'Tools & Modeling', items: 'Wind, Choice, Excel 3-Statement/DCF Modeling, Python (Pandas), Stata; CET-6 (575)' },
      ],
      summary: 'Analytical finance junior with solid valuation modeling and industry data-mining experience. Available 4–5 days/week for 4+ months.',
    },
  },
};

export function createResumeFromOnboarding(options: OnboardingOptions, indexNumber = 1): ResumeData {
  const { resumeLang, roleTrack, careerStage, hasInternship, templateId, prefillSample } = options;
  const pack = SAMPLE_PACKS[resumeLang][roleTrack];
  const titles = getRecommendedSectionTitles(roleTrack, resumeLang);
  const isExperienced = careerStage === 'experienced';

  if (isExperienced) {
    titles.summary = resumeLang === 'zh' ? '个人核心优势' : 'Core Highlights';
    titles.internship = resumeLang === 'zh' ? '工作经历' : 'Work Experience';
    titles.campus = resumeLang === 'zh' ? '附加加分项' : 'Awards & Extras';
  }

  const sectionOrder: SectionKey[] = isExperienced
    ? ['summary', 'internship', 'projects', 'skills', 'education', 'campus']
    : hasInternship
      ? ['education', 'internship', 'projects', 'skills', 'campus', 'summary']
      : ['education', 'projects', 'campus', 'skills', 'internship', 'summary'];

  const visibleSections: Record<SectionKey, boolean> = {
    education: true,
    internship: isExperienced ? true : hasInternship,
    projects: true,
    campus: !isExperienced,
    skills: true,
    summary: isExperienced,
  };

  const trackNameMap: Record<ResumeLang, Record<RoleTrack, string>> = {
    zh: {
      tech: '技术研发',
      product: '产品',
      operations: '运营',
      design: '设计',
      law: '法学',
      accounting: '财会审计',
      finance: '金融',
      general: '通用职能',
    },
    en: {
      tech: 'Tech',
      product: 'Product',
      operations: 'Operations',
      design: 'Design',
      law: 'Law',
      accounting: 'Accounting',
      finance: 'Finance',
      general: 'General',
    },
  };

  const title =
    resumeLang === 'zh'
      ? `${trackNameMap.zh[roleTrack]}${isExperienced ? '社招' : '实习'}简历 #${indexNumber}`
      : `${trackNameMap.en[roleTrack]} Resume #${indexNumber}`;

  if (!prefillSample) {
    return {
      schemaVersion: 1,
      id: makeId('res'),
      title,
      resumeLang,
      roleTrack,
      careerStage,
      templateId,
      density: 'standard',
      isSampleData: false,
      updatedAt: Date.now(),
      sectionOrder,
      visibleSections,
      sectionTitles: titles,
      basics: {
        fullName: '',
        targetRole: '',
        phone: '',
        email: '',
        location: '',
        link: '',
        schoolBrief: '',
        photo: '',
        showPhoto: true,
        photoShape: 'rect',
      },
      education: [
        {
          id: makeId('edu'),
          school: '',
          degree: resumeLang === 'zh' ? '本科' : 'B.S.',
          major: '',
          startDate: resumeLang === 'zh' ? '2023.09' : 'Sep 2023',
          endDate: resumeLang === 'zh' ? '2027.06' : 'Jun 2027',
          gpaOrRank: '',
          highlights: '',
        },
      ],
      internship: (isExperienced || hasInternship)
        ? [
            {
              id: makeId('int'),
              company: '',
              role: '',
              location: '',
              startDate: '',
              endDate: '',
              contextLine: '',
              bullets: [''],
            },
          ]
        : [],
      projects: [
        {
          id: makeId('prj'),
          name: '',
          role: '',
          techOrContext: '',
          startDate: '',
          endDate: '',
          contextLine: '',
          bullets: [''],
        },
      ],
      campus: [
        {
          id: makeId('cmp'),
          organization: '',
          role: '',
          startDate: '',
          endDate: '',
          bullets: [''],
        },
      ],
      skills: [
        {
          id: makeId('skl'),
          category: resumeLang === 'zh' ? '专业技能' : 'Technical Skills',
          items: '',
        },
      ],
      summary: '',
    };
  }

  return {
    schemaVersion: 1,
    id: makeId('res'),
    title,
    resumeLang,
    roleTrack,
    careerStage,
    templateId,
    density: 'standard',
    isSampleData: true,
    updatedAt: Date.now(),
    sectionOrder,
    visibleSections,
    sectionTitles: titles,
    basics: {
      fullName: resumeLang === 'zh' ? '林知行' : 'Alex Lin',
      targetRole: pack.targetRole,
      phone: resumeLang === 'zh' ? '138-0000-0000' : '+86 138-0000-0000',
      email: 'alex.lin@university.edu.cn',
      location: resumeLang === 'zh' ? '上海 · 可尽快到岗' : 'Shanghai · Available Immediately',
      link: roleTrack === 'tech' || roleTrack === 'design' ? 'github.com/alex-lin-demo' : '',
      schoolBrief: pack.schoolBrief,
      photo: '',
      showPhoto: true,
      photoShape: 'rect',
    },
    education: [
      {
        id: makeId('edu'),
        school: resumeLang === 'zh' ? '华东示范大学' : 'East China Demonstration University',
        degree: resumeLang === 'zh' ? '本科' : 'Bachelor',
        major: pack.major,
        startDate: resumeLang === 'zh' ? '2023.09' : 'Sep 2023',
        endDate: resumeLang === 'zh' ? '2027.06' : 'Jun 2027',
        gpaOrRank: resumeLang === 'zh' ? 'GPA 3.7 / 4.0（前 15%）' : 'GPA 3.7/4.0 (Top 15%)',
        highlights: pack.eduHighlights,
      },
    ],
    internship: (isExperienced || hasInternship)
      ? [
          {
            id: makeId('int'),
            company: pack.internship.company,
            role: pack.internship.role,
            location: pack.internship.location,
            startDate: resumeLang === 'zh' ? '2026.06' : 'Jun 2026',
            endDate: resumeLang === 'zh' ? '2026.09' : 'Sep 2026',
            contextLine: '',
            bullets: [...pack.internship.bullets],
          },
        ]
      : [],
    projects: pack.projects.map((p, idx) => ({
      id: makeId('prj'),
      name: p.name,
      role: p.role,
      techOrContext: p.techOrContext,
      startDate: resumeLang === 'zh' ? (idx === 0 ? '2026.03' : '2025.11') : idx === 0 ? 'Mar 2026' : 'Nov 2025',
      endDate: resumeLang === 'zh' ? (idx === 0 ? '2026.05' : '2026.01') : idx === 0 ? 'May 2026' : 'Jan 2026',
      contextLine: '',
      bullets: [...p.bullets],
    })),
    campus: [
      {
        id: makeId('cmp'),
        organization: pack.campus.organization,
        role: pack.campus.role,
        startDate: resumeLang === 'zh' ? '2024.09' : 'Sep 2024',
        endDate: resumeLang === 'zh' ? '2025.06' : 'Jun 2025',
        bullets: [...pack.campus.bullets],
      },
    ],
    skills: pack.skills.map((s) => ({
      id: makeId('skl'),
      category: s.category,
      items: s.items,
    })),
    summary: pack.summary,
  };
}

export function clearSampleContentFromResume(resume: ResumeData): ResumeData {
  const isZh = resume.resumeLang === 'zh';
  return {
    ...resume,
    isSampleData: false,
    updatedAt: Date.now(),
    basics: {
      fullName: '',
      targetRole: '',
      phone: '',
      email: '',
      location: '',
      link: '',
      schoolBrief: '',
      photo: resume.basics.photo || '',
      showPhoto: resume.basics.showPhoto ?? true,
      photoShape: resume.basics.photoShape || 'rect',
    },
    education: [
      {
        id: makeId('edu'),
        school: '',
        degree: isZh ? '本科' : 'B.S.',
        major: '',
        startDate: isZh ? '2023.09' : 'Sep 2023',
        endDate: isZh ? '2027.06' : 'Jun 2027',
        gpaOrRank: '',
        highlights: '',
      },
    ],
    internship: resume.visibleSections.internship
      ? [
          {
            id: makeId('int'),
            company: '',
            role: '',
            location: '',
            startDate: '',
            endDate: '',
            bullets: [''],
          },
        ]
      : [],
    projects: [
      {
        id: makeId('prj'),
        name: '',
        role: '',
        techOrContext: '',
        startDate: '',
        endDate: '',
        bullets: [''],
      },
    ],
    campus: [
      {
        id: makeId('cmp'),
        organization: '',
        role: '',
        startDate: '',
        endDate: '',
        bullets: [''],
      },
    ],
    skills: [
      {
        id: makeId('skl'),
        category: isZh ? '专业技能' : 'Skills',
        items: '',
      },
    ],
    summary: '',
  };
}

export function applyTrackSectionTitles(resume: ResumeData, nextTrack: RoleTrack): ResumeData {
  const titles = getRecommendedSectionTitles(nextTrack, resume.resumeLang);
  if (resume.careerStage === 'experienced') {
    titles.summary = resume.resumeLang === 'zh' ? '个人核心优势' : 'Core Highlights';
    titles.internship = resume.resumeLang === 'zh' ? '工作经历' : 'Work Experience';
    titles.campus = resume.resumeLang === 'zh' ? '附加加分项' : 'Awards & Extras';
  }
  return {
    ...resume,
    roleTrack: nextTrack,
    sectionTitles: titles,
    updatedAt: Date.now(),
  };
}

export function applyCareerSkeleton(resume: ResumeData, stage: CareerStage): ResumeData {
  const isZh = resume.resumeLang === 'zh';
  const baseTitles = getRecommendedSectionTitles(resume.roleTrack, resume.resumeLang);
  const hasInternContent = resume.internship.some(
    (i) => i.company.trim() || i.role.trim() || i.bullets.some((b) => b.trim()),
  );

  if (stage === 'experienced') {
    return {
      ...resume,
      careerStage: 'experienced',
      sectionOrder: ['summary', 'internship', 'projects', 'skills', 'education', 'campus'],
      visibleSections: {
        ...resume.visibleSections,
        summary: true,
        internship: true,
      },
      sectionTitles: {
        ...baseTitles,
        summary: isZh ? '个人核心优势' : 'Core Highlights',
        internship: isZh ? '工作经历' : 'Work Experience',
        campus: isZh ? '附加加分项' : 'Awards & Extras',
      },
      updatedAt: Date.now(),
    };
  }

  return {
    ...resume,
    careerStage: 'campus',
    sectionOrder: hasInternContent
      ? ['education', 'internship', 'projects', 'skills', 'campus', 'summary']
      : ['education', 'projects', 'campus', 'skills', 'internship', 'summary'],
    visibleSections: {
      ...resume.visibleSections,
      education: true,
      campus: true,
      summary: false,
    },
    sectionTitles: baseTitles,
    updatedAt: Date.now(),
  };
}
