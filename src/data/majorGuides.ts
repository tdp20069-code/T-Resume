import { DEFAULT_SECTION_TITLES } from '../i18n/translations';
import type { ResumeLang, RoleTrack, SectionKey, TemplateId, UILang } from '../types/resume';

export interface MajorGuide {
  recommendedTemplate: TemplateId;
  focusPoints: string[];
  credentialTip: string;
  recommendedSectionTitles: Record<ResumeLang, Partial<Record<SectionKey, string>>>;
  placeholders: Record<
    ResumeLang,
    {
      targetRole: string;
      projectName: string;
      skillItems: string;
    }
  >;
}

const MAJOR_SECTION_TITLES: Record<RoleTrack, Record<ResumeLang, Partial<Record<SectionKey, string>>>> = {
  tech: { zh: {}, en: {} },
  product: { zh: {}, en: {} },
  operations: { zh: {}, en: {} },
  design: { zh: {}, en: {} },
  law: {
    zh: {
      projects: '法律研究与模拟法庭',
      skills: '法律资质、检索工具与语言',
    },
    en: {
      projects: 'Legal Research & Moot Court',
      skills: 'Bar Progress, Legal Tools & Languages',
    },
  },
  accounting: {
    zh: {
      projects: '财税实训与案例分析',
      skills: '财会证书与专业工具',
    },
    en: {
      projects: 'Accounting & Financial Projects',
      skills: 'Certifications & Financial Tools',
    },
  },
  finance: {
    zh: {
      projects: '行研报告与估值项目',
      skills: '金融证书与分析工具',
    },
    en: {
      projects: 'Research & Valuation Projects',
      skills: 'Certifications & Analytical Tools',
    },
  },
  general: { zh: {}, en: {} },
};

const SHARED_PLACEHOLDERS: Record<RoleTrack, MajorGuide['placeholders']> = {
  tech: {
    zh: {
      targetRole: '例如：前端开发实习生 / Java 后端实习生',
      projectName: '例如：基于 React + Node.js 的校园课表与选课助手',
      skillItems: '例如：熟练使用 TypeScript / React / Java；了解 MySQL、Redis、Git',
    },
    en: {
      targetRole: 'e.g., Software Engineering Intern (Frontend / Backend)',
      projectName: 'e.g., Campus Course Scheduler & Review Platform',
      skillItems: 'e.g., TypeScript, React, Python, SQL, Git, Docker',
    },
  },
  product: {
    zh: {
      targetRole: '例如：产品经理实习生 / AI 产品助理实习生',
      projectName: '例如：面向大学生的零门槛简历工具产品策划与原型设计',
      skillItems: '例如：熟练使用 Figma / Axure 画原型，掌握 SQL 基础与漏斗分析',
    },
    en: {
      targetRole: 'e.g., Product Management Intern',
      projectName: 'e.g., Zero-Friction Intern Resume Builder (PRD & Prototype)',
      skillItems: 'e.g., Figma, Axure, SQL, Excel PivotTables, User Interviews',
    },
  },
  operations: {
    zh: {
      targetRole: '例如：内容运营实习生 / 活动增长实习生',
      projectName: '例如：高校春招求职指南小红书专题与社群裂变策划',
      skillItems: '例如：熟练使用秀米、剪映、Canva、Excel 数据透视表；CET-6',
    },
    en: {
      targetRole: 'e.g., Growth & Content Operations Intern',
      projectName: 'e.g., Spring Career Prep Content & Referral Campaign',
      skillItems: 'e.g., Copywriting, Canva, CapCut, Excel VLOOKUP/PivotTables',
    },
  },
  design: {
    zh: {
      targetRole: '例如：UI/UX 设计实习生（附作品集链接）',
      projectName: '例如：跨平台工具 App 界面规范与交互改版设计',
      skillItems: '例如：精通 Figma、Photoshop、Illustrator；了解响应式栅格与组件库',
    },
    en: {
      targetRole: 'e.g., UI/UX Design Intern (Portfolio Attached)',
      projectName: 'e.g., Cross-Platform Productivity App Design System',
      skillItems: 'e.g., Figma, Photoshop, Illustrator, Design Systems, Prototyping',
    },
  },
  law: {
    zh: {
      targetRole: '例如：律所非诉实习生 / 诉讼仲裁实习生 / 企业法务实习生',
      projectName: '例如：民商事模拟法庭 / “公司人格否认”类案检索研究报告',
      skillItems: '例如：已通过法考客观题（或备考中）；熟练使用威科先行、北大法宝、Westlaw；CET-6 (580)',
    },
    en: {
      targetRole: 'e.g., Legal Intern (Corporate / Litigation / In-House)',
      projectName: 'e.g., Jessup Moot Court / Cross-Border M&A Case Research',
      skillItems: 'e.g., PRC Bar Exam (Objective Passed); Westlaw, LexisNexis, PKULaw; IELTS 7.5',
    },
  },
  accounting: {
    zh: {
      targetRole: '例如：审计实习生 / 财务分析实习生 / 税务咨询实习生',
      projectName: '例如：某制造业上市公司年报舞弊识别与财务比率分析实训',
      skillItems: '例如：CPA 已过会计、审计 2 科；初级会计职称；熟练使用 Excel 透视表/VLOOKUP、用友/SAP',
    },
    en: {
      targetRole: 'e.g., Audit Intern / Financial Reporting Intern / Tax Intern',
      projectName: 'e.g., Listed Company Annual Report Audit & Ratio Analysis Case',
      skillItems: 'e.g., CPA (2/6 Passed) / ACCA (7/13); Excel PivotTables/VLOOKUP, SAP, Kingdee',
    },
  },
  finance: {
    zh: {
      targetRole: '例如：券商行研实习生 / 投行部实习生 / 银行管培实习生',
      projectName: '例如：新能源储能行业深度研究与可比公司 DCF 估值建模',
      skillItems: '例如：通过 CFA 一级 / 证券从业资格；熟练使用 Wind、Choice、Excel 建模、Python/Stata',
    },
    en: {
      targetRole: 'e.g., Equity Research Intern / Investment Banking Intern',
      projectName: 'e.g., Energy Storage Sector Deep-Dive & DCF Valuation Model',
      skillItems: 'e.g., CFA Level I Candidate; Wind, Bloomberg, Excel Financial Modeling, Python',
    },
  },
  general: {
    zh: {
      targetRole: '例如：人力资源实习生 / 综合管理实习生 / 咨询项目助理',
      projectName: '例如：校园大型双选会雇主接待与活动执行统筹',
      skillItems: '例如：精通 Excel 函数透视、PPT 汇报与 Word 排版；CET-6',
    },
    en: {
      targetRole: 'e.g., HR Intern / Operations & Management Intern',
      projectName: 'e.g., University Spring Career Fair Logistics Lead',
      skillItems: 'e.g., Excel (VLOOKUP, PivotTables), PowerPoint, Notion; CET-6',
    },
  },
};

export const MAJOR_GUIDES: Record<UILang, Record<RoleTrack, MajorGuide>> = {
  zh: {
    tech: {
      recommendedTemplate: 'tech',
      focusPoints: [
        '明确技术栈与工程落地细节（用什么框架解决了什么性能/稳定性问题）',
        '无公司实习时，课程大作业、个人项目与 GitHub 主页是最强证明',
        '尽量给出可量化指标：耗时缩短 %、并发/数据规模、测试覆盖率',
      ],
      credentialTip: '建议在基本信息填上 GitHub / Gitee 或在线项目演示链接。',
      recommendedSectionTitles: MAJOR_SECTION_TITLES.tech,
      placeholders: SHARED_PLACEHOLDERS.tech,
    },
    product: {
      recommendedTemplate: 'classic',
      focusPoints: [
        '按“用户痛点 → 方案设计(PRD/原型) → 推动上线 → 数据结果”写经历',
        '突出你做过的用户访谈样本量、漏斗分析或留存/转化提升',
        '哪怕是自发策划的产品分析/校园工具 Demo，也比空泛描述更有力',
      ],
      credentialTip: '建议在技能栏注明原型工具（Figma/Axure）与数据分析能力（SQL/Excel）。',
      recommendedSectionTitles: MAJOR_SECTION_TITLES.product,
      placeholders: SHARED_PLACEHOLDERS.product,
    },
    operations: {
      recommendedTemplate: 'fresh',
      focusPoints: [
        '运营简历最看重“结果数字”：阅读量、涨粉数、拉新转化率、活动参与人数',
        '写清你搭建或优化的 SOP / 复盘方法（如标题/封面测试、社群促活机制）',
        '校园媒体运营、自媒体账号实战经验可直接当成准实习经历来写',
      ],
      credentialTip: '如果有运营作品集或爆款图文链接，可以附在个人链接处。',
      recommendedSectionTitles: MAJOR_SECTION_TITLES.operations,
      placeholders: SHARED_PLACEHOLDERS.operations,
    },
    design: {
      recommendedTemplate: 'sidebar',
      focusPoints: [
        '作品集链接几乎是设计岗硬门槛，请务必放在简历顶部醒目位置',
        '描述设计项目时兼顾“审美规范 + 体验提升 + 与研发协作还原度”',
        '突出组件库搭建、可用性测试轮次或设计改版带来的完成率提升',
      ],
      credentialTip: '务必补充 Figma / 站酷 / Behance / 在线作品集链接。',
      recommendedSectionTitles: MAJOR_SECTION_TITLES.design,
      placeholders: SHARED_PLACEHOLDERS.design,
    },
    law: {
      recommendedTemplate: 'academic',
      focusPoints: [
        '律所/法务最关注：法考通过进度（客观题/主观题）+ 英语水平（六级/雅思/法律英语）',
        '写实基础业务动作：类案与法规检索、尽职调查底稿核查、合同审阅与起草文书类型',
        '无律所实习时，重点写模拟法庭（如 Jessup/理律杯）、法律诊所与论文/类案检索报告',
      ],
      credentialTip: '必写项：法考进度 + 检索工具（威科先行/北大法宝/Westlaw）+ 外语成绩。',
      recommendedSectionTitles: MAJOR_SECTION_TITLES.law,
      placeholders: SHARED_PLACEHOLDERS.law,
    },
    accounting: {
      recommendedTemplate: 'business',
      focusPoints: [
        '四大/内资所与企业财务极其看重证书进度：CPA 通过科目、ACCA 科目或初级会计',
        '审计/财务经历要具体到科目与程序：如货币资金/应收账款抽凭、函证跟进、底稿编制、纳税申报',
        '强调严谨度与工具效率：Excel（VLOOKUP/透视表）、SAP/用友/金蝶及多表核对能力',
      ],
      credentialTip: '必写项：CPA/ACCA/初级会计进度 + Excel 数据处理/财务软件熟练度。',
      recommendedSectionTitles: MAJOR_SECTION_TITLES.accounting,
      placeholders: SHARED_PLACEHOLDERS.accounting,
    },
    finance: {
      recommendedTemplate: 'compact_pro',
      focusPoints: [
        '券商/银行/咨询看重：行研报告覆盖行业、财务建模（DCF/可比公司）与数据工具熟练度',
        '突出定量处理规模与产出：清洗多少家公司数据、撰写多少页深度报告、跟踪哪些核心指标',
        '证书进展（CFA 一级/证券/基金从业）与竞赛经历（商赛/建模赛）是重要加分项',
      ],
      credentialTip: '必写项：Wind/Choice/Bloomberg/Python/Excel 建模能力 + 金融证书进度。',
      recommendedSectionTitles: MAJOR_SECTION_TITLES.finance,
      placeholders: SHARED_PLACEHOLDERS.finance,
    },
    general: {
      recommendedTemplate: 'classic',
      focusPoints: [
        '突出沟通协调、多任务推进、跨部门合作与办公软件提效成果',
        '用具体规模替代空话：协调多少人/多少场活动、节省多少整理时间',
        '在自我评价或基本信息写明每周可实习天数与到岗时间，非常加分',
      ],
      credentialTip: '建议写明 Office 进阶能力（Excel 透视表/PPT/公文排版）与英语等级。',
      recommendedSectionTitles: MAJOR_SECTION_TITLES.general,
      placeholders: SHARED_PLACEHOLDERS.general,
    },
  },
  en: {
    tech: {
      recommendedTemplate: 'tech',
      focusPoints: [
        'Highlight exact tech stacks and concrete engineering outcomes (latency, reliability, scale)',
        'Course capstones and GitHub repos carry strong weight when you have no prior internship',
        'Quantify impact with numbers: % speedup, records processed, or test coverage',
      ],
      credentialTip: 'Add your GitHub or live project demo URL in Basic Info.',
      recommendedSectionTitles: MAJOR_SECTION_TITLES.tech,
      placeholders: SHARED_PLACEHOLDERS.tech,
    },
    product: {
      recommendedTemplate: 'classic',
      focusPoints: [
        'Structure bullets around: User Pain Point → PRD/Wireframe → Cross-team Launch → Metric Gain',
        'Include user interview sample sizes, funnel diagnostics, or retention improvements',
        'Self-initiated product teardowns or campus MVP prototypes work great as Projects',
      ],
      credentialTip: 'List prototyping tools (Figma/Axure) and analytics skills (SQL/Excel).',
      recommendedSectionTitles: MAJOR_SECTION_TITLES.product,
      placeholders: SHARED_PLACEHOLDERS.product,
    },
    operations: {
      recommendedTemplate: 'fresh',
      focusPoints: [
        'Lead with measurable growth numbers: views, follower growth, conversion rates, or signups',
        'Show repeatable SOPs or A/B tests you built rather than listing daily chores',
        'Student media or personal content channels count as real execution proof',
      ],
      credentialTip: 'Include links to top-performing campaigns or content portfolios if available.',
      recommendedSectionTitles: MAJOR_SECTION_TITLES.operations,
      placeholders: SHARED_PLACEHOLDERS.operations,
    },
    design: {
      recommendedTemplate: 'sidebar',
      focusPoints: [
        'A portfolio link is essential for design internships — keep it prominent at the top',
        'Connect visual craft with usability testing, design systems, and dev handoff accuracy',
        'Highlight component standardization or task completion gains after redesigns',
      ],
      credentialTip: 'Make sure your Figma / Behance / personal portfolio link is filled in.',
      recommendedSectionTitles: MAJOR_SECTION_TITLES.design,
      placeholders: SHARED_PLACEHOLDERS.design,
    },
    law: {
      recommendedTemplate: 'academic',
      focusPoints: [
        'Legal recruiters prioritize Bar Exam status + strong English / bilingual drafting skills',
        'Be concrete about legal tasks: case-law research, DD document review, contract drafting/redlining',
        'No firm internship yet? Spotlight Moot Court (Jessup, Vis), legal clinics, and research memos',
      ],
      credentialTip: 'Must-haves: Bar exam progress + legal databases (Westlaw/Lexis/PKULaw) + English score.',
      recommendedSectionTitles: MAJOR_SECTION_TITLES.law,
      placeholders: SHARED_PLACEHOLDERS.law,
    },
    accounting: {
      recommendedTemplate: 'business',
      focusPoints: [
        'Big 4 & corporate finance screen heavily for CPA/ACCA/Junior Accounting exam progress',
        'Name specific audit procedures & accounts: vouching cash/AR, confirmations, workpapers, tax filings',
        'Highlight spreadsheet precision and ERP fluency (Excel VLOOKUP/PivotTables, SAP, Kingdee)',
      ],
      credentialTip: 'Must-haves: CPA/ACCA passed papers + Excel/ERP proficiency.',
      recommendedSectionTitles: MAJOR_SECTION_TITLES.accounting,
      placeholders: SHARED_PLACEHOLDERS.accounting,
    },
    finance: {
      recommendedTemplate: 'compact_pro',
      focusPoints: [
        'Highlight sector coverage, financial modeling (DCF, comps), and market data tool fluency',
        'Quantify analytical output: companies screened, report pages authored, metrics tracked',
        'CFA exam candidacy and case/valuation competitions add strong credibility',
      ],
      credentialTip: 'Must-haves: Wind/Bloomberg/Excel Modeling/Python + CFA or licensing progress.',
      recommendedSectionTitles: MAJOR_SECTION_TITLES.finance,
      placeholders: SHARED_PLACEHOLDERS.finance,
    },
    general: {
      recommendedTemplate: 'classic',
      focusPoints: [
        'Spotlight coordination scale, workflow automation, and reliable execution',
        'Replace vague duties with concrete numbers (candidates scheduled, hours saved)',
        'State weekly availability and start date clearly for HR screening',
      ],
      credentialTip: 'Highlight Excel/PowerPoint mastery and language proficiency.',
      recommendedSectionTitles: MAJOR_SECTION_TITLES.general,
      placeholders: SHARED_PLACEHOLDERS.general,
    },
  },
};

export function getRecommendedSectionTitles(
  roleTrack: RoleTrack,
  resumeLang: ResumeLang,
): Record<SectionKey, string> {
  return {
    ...DEFAULT_SECTION_TITLES[resumeLang],
    ...MAJOR_SECTION_TITLES[roleTrack][resumeLang],
  };
}
