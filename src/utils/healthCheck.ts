import { WEAK_VERBS } from '../data/writingHelper';
import type { HealthIssue, ResumeData, UILang } from '../types/resume';

export function runResumeHealthCheck(
  resume: ResumeData,
  fillPercent: number,
  uiLang: UILang,
): HealthIssue[] {
  const issues: HealthIssue[] = [];
  const isZh = uiLang === 'zh';

  // 1. Contact info check
  if (!resume.basics.fullName.trim()) {
    issues.push({
      id: 'missing-name',
      severity: 'error',
      section: 'basics',
      message: isZh ? '缺少「姓名」：请先填写你的姓名' : 'Missing full name in Basic Info',
    });
  }
  if (!resume.basics.phone.trim() && !resume.basics.email.trim()) {
    issues.push({
      id: 'missing-contact',
      severity: 'error',
      section: 'basics',
      message: isZh
        ? '缺少联系方式：至少填写手机号或邮箱，避免 HR 无法联系'
        : 'Missing contact info: add at least a phone number or email',
    });
  }

  // 1b. Phone 3-4-4 & professional email checks
  const rawPhone = resume.basics.phone.trim();
  if (/^1\d{10}$/.test(rawPhone)) {
    issues.push({
      id: 'phone-format',
      severity: 'tip',
      section: 'basics',
      message: isZh
        ? '手机号建议写成 3-4-4 分段格式（如 138-0013-8000），HR 拨号不易看串行'
        : 'Format mobile as 3-4-4 (e.g., 138-0013-8000) for faster HR dialing.',
    });
  }
  const rawEmail = resume.basics.email.trim();
  if (/^\d{7,}@qq\.com$/i.test(rawEmail)) {
    issues.push({
      id: 'qq-numeric-email',
      severity: 'tip',
      section: 'basics',
      message: isZh
        ? '建议将纯数字 QQ 邮箱换成姓名拼音/英文邮箱（如 name@outlook.com 或 name@163.com），更显职业度'
        : 'Consider replacing a long numeric QQ email with a name-based professional email.',
    });
  }

  // 2. Page overflow / sparse check
  if (fillPercent > 100) {
    issues.push({
      id: 'page-overflow',
      severity: 'warning',
      message: isZh
        ? `当前内容已超出 A4 单页（约 ${fillPercent}%），实习简历建议精简或切换「紧凑」密度控制在一页内`
        : `Resume overflows 1 A4 page (${fillPercent}%). Trim lines or switch to Compact density.`,
    });
  } else if (fillPercent > 0 && fillPercent < 48) {
    issues.push({
      id: 'page-sparse',
      severity: 'tip',
      message: isZh
        ? `当前单页填充率约 ${fillPercent}%，版面偏空，可再补充项目细节或校园经历`
        : `Page fill is ${fillPercent}%. Consider expanding project details or campus activities.`,
    });
  }

  // 3. Education check
  if (resume.visibleSections.education) {
    const hasEdu = resume.education.some((e) => e.school.trim() && e.major.trim());
    if (!hasEdu) {
      issues.push({
        id: 'missing-edu',
        severity: 'warning',
        section: 'education',
        message: isZh
          ? '教育背景未填写完整（学校或专业为空）'
          : 'Education section is missing school or major',
      });
    }
  }

  // 4. Bullets quality check (weak verbs + lack of numbers/metrics)
  const weakList = WEAK_VERBS[resume.resumeLang];
  const allBullets: Array<{ text: string; section: 'internship' | 'projects' | 'campus' }> = [];

  if (resume.visibleSections.internship) {
    for (const item of resume.internship) {
      for (const b of item.bullets) {
        if (b.trim()) allBullets.push({ text: b.trim(), section: 'internship' });
      }
    }
  }
  if (resume.visibleSections.projects) {
    for (const item of resume.projects) {
      for (const b of item.bullets) {
        if (b.trim()) allBullets.push({ text: b.trim(), section: 'projects' });
      }
    }
  }
  if (resume.visibleSections.campus) {
    for (const item of resume.campus) {
      for (const b of item.bullets) {
        if (b.trim()) allBullets.push({ text: b.trim(), section: 'campus' });
      }
    }
  }

  if (allBullets.length > 0) {
    const weakBullets = allBullets.filter((b) => {
      const lower = b.text.toLowerCase();
      return weakList.some((w) =>
        resume.resumeLang === 'zh' ? b.text.startsWith(w) : lower.startsWith(w),
      );
    });
    if (weakBullets.length > 0) {
      issues.push({
        id: 'weak-verbs',
        severity: 'tip',
        section: weakBullets[0].section,
        message: isZh
          ? `发现 ${weakBullets.length} 条经历以「参与/负责/帮忙」等弱词开头，可用「STAR 写作助手」换成更具体的主导动作词`
          : `${weakBullets.length} bullet(s) start with passive phrases ("helped", "worked on"). Swap for strong action verbs.`,
      });
    }

    const quantifiedCount = allBullets.filter((b) => /\d+/.test(b.text)).length;
    if (quantifiedCount === 0) {
      issues.push({
        id: 'no-metrics',
        severity: 'tip',
        section: allBullets[0].section,
        message: isZh
          ? '工作/项目要点中尚未出现量化数字（如耗时、人数、转化率），加入数字会显著提升说服力'
          : 'No numbers or metrics found in your bullets. Adding counts, % gains, or scale boosts impact.',
      });
    }

    // 4b. "We/Our team" passive attribution check
    const teamBullets = allBullets.filter((b) =>
      /我们团队|我们小组|大家一起|we built|our team/i.test(b.text),
    );
    if (teamBullets.length > 0) {
      issues.push({
        id: 'team-attribution',
        severity: 'tip',
        section: teamBullets[0].section,
        message: isZh
          ? '发现要点中有「我们团队/大家一起」表述，面试官只看重你个人独立承担的职责与产出'
          : 'Avoid "our team/we built" — clearly isolate your individual ownership and delivery.',
      });
    }

    // 4c. Over-bolding discipline check (10%-15% recommended)
    let totalChars = 0;
    let boldChars = 0;
    for (const b of allBullets) {
      totalChars += b.text.replace(/\*\*/g, '').length;
      const matches = b.text.match(/\*\*([^*]+)\*\*/g);
      if (matches) {
        for (const m of matches) boldChars += m.length - 4;
      }
    }
    if (totalChars > 40 && boldChars / totalChars > 0.28) {
      issues.push({
        id: 'over-bolding',
        severity: 'tip',
        section: allBullets[0].section,
        message: isZh
          ? '加粗文字占比偏高（>28%）：建议每条只加粗 1–2 个最核心的结果数字，全页加粗控制在 10%–15%'
          : 'Too much bold text (>28%). Bold only 1–2 key numbers/outcomes per bullet (10%–15% total).',
      });
    }
  }

  // 4d. Generic self-evaluation cliché & "精通" overuse checks
  if (resume.visibleSections.summary && resume.summary.trim()) {
    const sum = resume.summary.trim();
    const hasCliché = /性格开朗|学习能力强|吃苦耐劳|抗压能力强|热爱团队|hardworking|fast learner|team player/i.test(sum);
    if (hasCliché && !/\d+/.test(sum)) {
      issues.push({
        id: 'summary-cliche',
        severity: 'warning',
        section: 'summary',
        message: isZh
          ? '底部「自我评价」包含性格开朗/学习能力强等套话且无数字支撑：应届生建议直接隐藏该模块，或用“定位+战绩+能力”3句话公式重写'
          : 'Summary relies on generic clichés without numbers. Interns should hide it or use the 3-sentence fact formula.',
      });
    }
  }

  if (resume.visibleSections.skills) {
    const skillText = resume.skills.map((s) => `${s.category} ${s.items}`).join(' ');
    const expertMatches = skillText.match(/精通|expert/gi);
    if (expertMatches && expertMatches.length >= 2) {
      issues.push({
        id: 'skill-expert-overuse',
        severity: 'warning',
        section: 'skills',
        message: isZh
          ? '技能栏多次出现「精通」：面试官会对“精通”项深挖底层原理，日常高频使用建议写「熟练」，做过 Demo 写「了解」'
          : 'Multiple "Expert" claims detected. Reserve "Expert" only for topics you can defend in deep technical interviews.',
      });
    }
  }

  // 5. Major-specific offline checks
  const corpus = buildVisibleResumeCorpus(resume);

  if (resume.roleTrack === 'law') {
    if (!/法考|法律职业资格|司法考试|bar exam|\bbar\b/i.test(corpus)) {
      issues.push({
        id: 'law-bar',
        severity: 'tip',
        section: 'skills',
        message: isZh
          ? '【法学专属】建议在技能或简标写明「法考进度」（如：已过法考客观题 / 备考中），律所初筛极看重此项'
          : '[Law] Mention your Bar Exam status (e.g., Objective Passed / Candidate) in Skills or Headline.',
      });
    }
    if (!/威科|法宝|westlaw|lexis|聚法|无讼|检索/i.test(corpus)) {
      issues.push({
        id: 'law-tools',
        severity: 'tip',
        section: 'skills',
        message: isZh
          ? '【法学专属】建议写明法律检索工具（如威科先行、北大法宝、Westlaw、裁判文书网）'
          : '[Law] List legal research databases you use (e.g., Westlaw, LexisNexis, PKULaw).',
      });
    }
    if (!/cet|ielts|toefl|tem-?8|雅思|托福|六级|专八|法律英语|english/i.test(corpus)) {
      issues.push({
        id: 'law-english',
        severity: 'tip',
        section: 'skills',
        message: isZh
          ? '【法学专属】涉外/红圈律所与法务重视外语能力，建议补充六级/雅思/托福或英文审阅经验'
          : '[Law] Add English proficiency scores (CET-6/IELTS/TOEFL) or bilingual drafting experience.',
      });
    }
  } else if (resume.roleTrack === 'accounting') {
    if (!/cpa|acca|cma|aicpa|初级会计|注会|会计职称/i.test(corpus)) {
      issues.push({
        id: 'acc-cert',
        severity: 'tip',
        section: 'skills',
        message: isZh
          ? '【财会专属】建议注明考证进度（如：CPA 已过会计/审计、ACCA 科目数或初级会计职称）'
          : '[Accounting] Highlight certification progress (e.g., CPA/ACCA passed papers or Junior Accounting cert).',
      });
    }
    if (!/excel|vlookup|透视|sap|用友|金蝶|erp|底稿|抽凭|函证|power\s?bi/i.test(corpus)) {
      issues.push({
        id: 'acc-tools',
        severity: 'tip',
        section: 'skills',
        message: isZh
          ? '【财会专属】建议补充审计/财务实务词与工具（如底稿编制、抽凭、函证、Excel 透视表、SAP/用友）'
          : '[Accounting] Mention audit tasks & tools (workpapers, vouching, Excel PivotTables/VLOOKUP, SAP/ERP).',
      });
    }
  } else if (resume.roleTrack === 'finance') {
    if (!/cfa|证券|基金|wind|bloomberg|choice|dcf|估值|python|stata|excel/i.test(corpus)) {
      issues.push({
        id: 'fin-tools',
        severity: 'tip',
        section: 'skills',
        message: isZh
          ? '【金融专属】建议突出金融数据库与建模能力（Wind/Choice/DCF 估值/Python）或 CFA/从业考证进度'
          : '[Finance] Highlight data tools (Wind/Bloomberg/Python), DCF modeling, or CFA/licensing progress.',
      });
    }
  } else if (resume.roleTrack === 'tech') {
    if (!resume.basics.link.trim()) {
      issues.push({
        id: 'tech-link',
        severity: 'tip',
        section: 'basics',
        message: isZh
          ? '【技术专属】建议在基本信息填写 GitHub、Gitee 或个人项目在线演示链接'
          : '[Tech] Add a GitHub or live demo link in Basic Info to showcase your code.',
      });
    }
  } else if (resume.roleTrack === 'design') {
    if (!resume.basics.link.trim()) {
      issues.push({
        id: 'design-portfolio',
        severity: 'warning',
        section: 'basics',
        message: isZh
          ? '【设计专属】设计实习通常必须附作品集链接，请在基本信息补充作品集网址或网盘说明'
          : '[Design] Design internships strongly expect a portfolio URL — add one in Basic Info.',
      });
    }
  } else if (resume.roleTrack === 'product' || resume.roleTrack === 'operations') {
    if (!/figma|axure|prd|sql|转化|留存|曝光|阅读|拉新|漏斗|funnel|retention|ctr/i.test(corpus)) {
      issues.push({
        id: 'po-metrics',
        severity: 'tip',
        section: 'projects',
        message: isZh
          ? '【产品/运营专属】建议补充工具词（PRD/Figma/SQL）或核心业务指标（留存、转化率、阅读量、拉新）'
          : '[Product/Ops] Include domain tools (PRD, Figma, SQL) or funnel metrics (retention, CTR, conversion).',
      });
    }
  }

  return issues;
}

function buildVisibleResumeCorpus(resume: ResumeData): string {
  const parts: string[] = [
    resume.basics.targetRole,
    resume.basics.schoolBrief,
    resume.basics.link,
  ];
  if (resume.visibleSections.education) {
    resume.education.forEach((e) => parts.push(e.school, e.major, e.degree, e.gpaOrRank, e.highlights));
  }
  if (resume.visibleSections.internship) {
    resume.internship.forEach((i) => parts.push(i.company, i.role, ...i.bullets));
  }
  if (resume.visibleSections.projects) {
    resume.projects.forEach((p) => parts.push(p.name, p.role, p.techOrContext, ...p.bullets));
  }
  if (resume.visibleSections.campus) {
    resume.campus.forEach((c) => parts.push(c.organization, c.role, ...c.bullets));
  }
  if (resume.visibleSections.skills) {
    resume.skills.forEach((s) => parts.push(s.category, s.items));
  }
  if (resume.visibleSections.summary) {
    parts.push(resume.summary);
  }
  return parts.join(' ').toLowerCase();
}
