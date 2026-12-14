import type { ResumeLang, RoleTrack } from '../types/resume';

export interface VerbGroup {
  category: string;
  verbs: string[];
}

export const ACTION_VERBS: Record<ResumeLang, VerbGroup[]> = {
  zh: [
    {
      category: '开发与实现（技术类常用）',
      verbs: ['主导搭建', '设计并实现', '重构优化', '独立开发', '封装', '排查并修复', '自动化', '接入并联调'],
    },
    {
      category: '分析与策划（产品/商科常用）',
      verbs: ['梳理分析', '调研提炼', '主导策划', '推动落地', '制定规范', '搭建体系', '定位并解决'],
    },
    {
      category: '执行与增长（运营/校园常用）',
      verbs: ['统筹推进', '策划执行', '引流拉新', '复盘迭代', '协调沟通', '编写输出', '提升转化'],
    },
  ],
  en: [
    {
      category: 'Engineering & Building',
      verbs: ['Architected', 'Built', 'Engineered', 'Refactored', 'Implemented', 'Automated', 'Optimized', 'Integrated'],
    },
    {
      category: 'Analysis & Product',
      verbs: ['Analyzed', 'Designed', 'Defined', 'Spearheaded', 'Streamlined', 'Validated', 'Prioritized', 'Conducted'],
    },
    {
      category: 'Execution & Leadership',
      verbs: ['Executed', 'Coordinated', 'Launched', 'Accelerated', 'Led', 'Established', 'Organized', 'Delivered'],
    },
  ],
};

export const TRACK_ACTION_VERBS: Record<ResumeLang, Partial<Record<RoleTrack, VerbGroup>>> = {
  zh: {
    law: {
      category: '法学 / 律所高频动词',
      verbs: ['检索整理', '核查尽调', '审阅修改', '起草拟定', '撰写法律意见', '归档证据链', '协助庭审'],
    },
    accounting: {
      category: '会计 / 审计高频动词',
      verbs: ['编制底稿', '执行抽凭', '核对调节', '跟进函证', '核算归集', '测算分析', '复核校验'],
    },
    finance: {
      category: '金融 / 行研高频动词',
      verbs: ['搭建估值模型', '梳理行业研报', '测算敏感性', '追踪高频指标', '访谈尽调', '筛选清洗数据'],
    },
    tech: {
      category: '技术研发高频动词',
      verbs: ['设计并实现', '重构优化', '独立开发', '封装复用', '排查并修复', '自动化'],
    },
    product: {
      category: '产品策划高频动词',
      verbs: ['访谈提炼', '撰写PRD', '绘制原型', '推动上线', '漏斗归因', '优化转化'],
    },
    operations: {
      category: '运营增长高频动词',
      verbs: ['策划落地', '裂变拉新', '排版日更', '复盘迭代', '提升打开率', '搭建SOP'],
    },
    design: {
      category: '设计体验高频动词',
      verbs: ['搭建组件库', '主导视觉改版', '规范切图交付', '开展可用性测试', '打磨交互细节'],
    },
  },
  en: {
    law: {
      category: 'Legal & Law Firm Verbs',
      verbs: ['Researched', 'Reviewed', 'Drafted', 'Redlined', 'Conducted DD', 'Compiled', 'Prepared'],
    },
    accounting: {
      category: 'Accounting & Audit Verbs',
      verbs: ['Prepared workpapers', 'Vouched', 'Reconciled', 'Tracked confirmations', 'Audited', 'Verified', 'Automated'],
    },
    finance: {
      category: 'Finance & Research Verbs',
      verbs: ['Modeled', 'Valued', 'Analyzed', 'Benchmarked', 'Tracked', 'Synthesized', 'Evaluated'],
    },
    tech: {
      category: 'Engineering Verbs',
      verbs: ['Architected', 'Built', 'Refactored', 'Engineered', 'Optimized', 'Automated'],
    },
    product: {
      category: 'Product Verbs',
      verbs: ['Interviewed', 'Authored PRD', 'Wireframed', 'Prioritized', 'Launched', 'Improved'],
    },
    operations: {
      category: 'Growth & Operations Verbs',
      verbs: ['Executed', 'Scaled', 'Launched', 'Optimized', 'Curated', 'Increased'],
    },
    design: {
      category: 'UI/UX Design Verbs',
      verbs: ['Standardized', 'Redesigned', 'Prototyped', 'Conducted usability tests', 'Delivered'],
    },
  },
};

export const WEAK_VERBS: Record<ResumeLang, string[]> = {
  zh: ['参与了', '参与', '负责了', '负责', '帮忙', '协助了', '了解', '学习了', '做了一些', '主要做'],
  en: ['helped with', 'helped', 'worked on', 'responsible for', 'assisted with', 'did', 'participated in', 'learned about'],
};

export const ROLE_EXAMPLE_BULLETS: Record<ResumeLang, Record<RoleTrack, string[]>> = {
  zh: {
    tech: [
      '使用 React + TypeScript 重构核心表单校验逻辑，减少重复代码 30%，拦截 95% 以上异常提交。',
      '排查并优化首屏大图片与路由懒加载，将页面平均加载耗时从 2.9s 缩短至 1.5s。',
      '基于 Python 编写数据清洗与自动校验脚本，将原本需人工核对 2 小时的课程表处理缩短至 3 分钟。',
      '搭建本地自动化测试与 Git 提交规范，保障 4 人团队课程大作业期间零线上白屏事故。',
    ],
    product: [
      '访谈 15 名目标用户并输出核心痛点地图，推动简化注册引导流程 2 步，注册完成率提升 12%。',
      '独立撰写 2 份产品需求文档（PRD）并绘制 Figma 交互原型，协同研发按期完成版本交付。',
      '利用 SQL 与 Excel 分析近 30 天功能使用漏斗，定位次日流失高发环节并提出 3 项优化方案。',
    ],
    operations: [
      '独立撰写并排版 8 篇校园干货图文，单篇最高阅读突破 1.5 万，累计带来 900+ 精准粉丝增长。',
      '策划“期中资料领取”社群裂变活动，优化海报利益点与欢迎语，3 天完成 500+ 新用户入群。',
      '建立公众号周报数据复盘表，对比分析封面点击率，使近 1 个月平均打开率提升 18%。',
    ],
    design: [
      '在 Figma 中梳理并搭建 20+ 基础 UI 组件规范，显著降低开发走查阶段的视觉还原沟通成本。',
      '主导校园服务 App 核心 6 个页面的视觉改版，经过 2 轮可用性测试后任务完成率提升 25%。',
      '独立产出活动专题页主视觉及多端切图交付规范，保障线上活动按期零差错发布。',
    ],
    general: [
      '协助推进 60+ 位校招候选人的简历初筛与面试排期协调，实现面试准时率与候选人好评率双 98%。',
      '重构团队周报与会议纪要模板，引入在线多维表汇总进度，每周为团队节省约 1.5 小时整理时间。',
      '统筹 30+ 参会企业物料分发与现场动线安排，活动后企业端满意度评分达到 4.8 / 5.0。',
    ],
    law: [
      '协助并购项目法律尽职调查，核查 40+ 份重大合同与资产权属文件，独立输出风险瑕疵清单 1 份。',
      '使用威科先行与北大法宝检索“股东回购效力”相关判例 25 篇，撰写 5,000 字类案检索报告供合伙人采用。',
      '独立起草并中英双语校对保密协议（NDA）、催告函等基础法律文书 10+ 份，零条款格式差错。',
      '在模拟法庭竞赛中承担英文书状核心章节撰写，整理引用 30+ 处权威判例，助力团队晋级全国赛。',
    ],
    accounting: [
      '独立编制货币资金、应收账款与预付账款等科目审计底稿 15+ 份，底稿复核一次性通过率达 95%。',
      '执行 100+ 笔大额银行流水与采购发票抽凭测试，跟进 30 家往来客户函证寄发及替代测试核查。',
      '利用 Excel VLOOKUP 与数据透视表自动化比对账龄与序时账差异，使团队对账耗时缩短约 40%。',
      '协助完成 8 家子公司月度增值税与附加税申报底稿核对，零逾期零差错完成纳税申报。',
    ],
    finance: [
      '使用 Wind、Choice 追踪行业高频价格与出货数据，搭建并每周更新涵盖 25 家标的公司的核心指标库。',
      '协助构建可比公司估值表（P/E、EV/EBITDA）与 DCF 敏感性测算模型，支撑 2 篇行业深度报告发布。',
      '整理 12 场上市公司业绩交流会与专家访谈纪要，提炼边际变化供首席分析师晨会使用。',
      '使用 Python 清洗近 4 年行业财务与宏观统计数据，量化验证核心增长驱动因子并输出图表 10+ 张。',
    ],
  },
  en: {
    tech: [
      'Built reusable form components with React and TypeScript, cutting duplicate UI code by 30% and reducing input errors.',
      'Optimized route-level code splitting and image lazy loading, improving average page load speed from 2.9s to 1.5s.',
      'Wrote Python scripts to automate CSV validation and cleanup, reducing manual processing time from 2 hours to 3 minutes.',
      'Configured ESLint and Git PR checks across a 4-person capstone team, shipping the final demo with zero runtime crashes.',
    ],
    product: [
      'Conducted 15 user interviews to pinpoint onboarding friction, removing 2 redundant steps and lifting signup completion by 12%.',
      'Authored 2 detailed PRDs with Figma wireframes and coordinated engineering sprints to launch features on schedule.',
      'Queried funnel metrics using SQL and Excel to identify drop-off points, proposing 3 UI copy improvements.',
    ],
    operations: [
      'Produced and published 8 career-prep articles, peaking at 15K views and driving 900+ organic followers.',
      'Launched a 3-day referral campaign for a student workshop, optimizing invite copy to onboard 500+ new members.',
      'Tracked weekly engagement metrics by headline style and post timing, lifting average click-through rate by 18%.',
    ],
    design: [
      'Standardized 20+ reusable UI components in Figma, streamlining design-to-code handoff and cutting QA revisions.',
      'Redesigned 6 core screens of a campus utility app, increasing task completion rate by 25% across 2 usability test rounds.',
      'Created campaign landing visuals and responsive asset specs for timely, pixel-accurate production launch.',
    ],
    general: [
      'Coordinated interview scheduling for 60+ candidates across 6 hiring managers, maintaining a 98% on-time rate.',
      'Standardized weekly team status trackers in shared spreadsheets, saving ~1.5 hours of manual reporting each week.',
      'Managed logistics and volunteer schedules for a 30-employer career fair, earning a 4.8/5.0 organizer rating.',
    ],
    law: [
      'Reviewed 40+ commercial contracts during legal due diligence for an M&A deal, flagging key default and title risks.',
      'Researched 25 precedent rulings via Westlaw and PKULaw, authoring a 5,000-word memo adopted by the supervising partner.',
      'Drafted and proofread 10+ bilingual legal documents including NDAs, demand letters, and corporate resolutions.',
      'Authored a core section of an English Jessup moot court memorial citing 30+ international treaties and ICJ precedents.',
    ],
    accounting: [
      'Prepared 15+ audit workpapers covering cash, AR, and prepayments with a 95% first-pass senior review rate.',
      'Executed vouching tests across 100+ bank slips and invoices while managing confirmation tracking for 30 counterparties.',
      'Automated aging-schedule vs. ledger reconciliations using Excel VLOOKUP and PivotTables, cutting manual time by 40%.',
      'Assisted with monthly VAT and surtax return workpaper checks across 8 subsidiaries with zero filing errors.',
    ],
    finance: [
      'Built and maintained a 25-company sector tracker via Wind and Choice covering weekly pricing and shipment trends.',
      'Constructed comparable valuation tables (P/E, EV/EBITDA) and DCF sensitivity sheets supporting 2 sector reports.',
      'Synthesized 12 earnings call transcripts into concise catalyst takeaways for senior analyst morning briefings.',
      'Cleaned 4-year financial datasets with Python to validate margin drivers and generate 10+ publication-ready charts.',
    ],
  },
};
