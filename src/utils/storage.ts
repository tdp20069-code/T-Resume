import { createResumeFromOnboarding, makeId } from '../data/presets';
import { DEFAULT_SECTION_TITLES } from '../i18n/translations';
import type { AppState, ResumeData, RoleTrack, SectionKey, TemplateId } from '../types/resume';

const STORAGE_KEY = 't_resume_app_state_v1';

const ALL_SECTIONS: SectionKey[] = [
  'education',
  'internship',
  'projects',
  'campus',
  'skills',
  'summary',
];

export function createDefaultAppState(): AppState {
  const starter = createResumeFromOnboarding(
    {
      resumeLang: 'zh',
      roleTrack: 'tech',
      careerStage: 'campus',
      hasInternship: true,
      templateId: 'classic',
      prefillSample: true,
    },
    1,
  );
  return {
    uiLang: 'zh',
    activeResumeId: starter.id,
    hasCompletedOnboarding: false,
    resumes: [starter],
  };
}

export function loadAppState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultAppState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    if (!parsed || !Array.isArray(parsed.resumes) || parsed.resumes.length === 0) {
      return createDefaultAppState();
    }
    const resumes = parsed.resumes.map(normalizeResume).filter((r): r is ResumeData => r !== null);
    if (resumes.length === 0) return createDefaultAppState();
    const activeId = resumes.some((r) => r.id === parsed.activeResumeId)
      ? (parsed.activeResumeId as string)
      : resumes[0].id;
    return {
      uiLang: parsed.uiLang === 'en' ? 'en' : 'zh',
      activeResumeId: activeId,
      hasCompletedOnboarding: Boolean(parsed.hasCompletedOnboarding),
      resumes,
    };
  } catch {
    return createDefaultAppState();
  }
}

export function saveAppState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function duplicateResume(source: ResumeData): ResumeData {
  const copySuffix = source.resumeLang === 'zh' ? ' (副本)' : ' (Copy)';
  return {
    ...JSON.parse(JSON.stringify(source)),
    id: makeId('res'),
    title: `${source.title}${copySuffix}`,
    updatedAt: Date.now(),
  };
}

export function exportResumeJson(resume: ResumeData): void {
  const payload = JSON.stringify(resume, null, 2);
  const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const safeName = (resume.title || 't-resume').replace(/[\\/:*?"<>|]/g, '-');
  const a = document.createElement('a');
  a.href = url;
  a.download = `${safeName}.tresume.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function parseAndValidateResumeJson(rawText: string): ResumeData | null {
  try {
    const data = JSON.parse(rawText);
    const normalized = normalizeResume(data);
    if (!normalized) return null;
    return {
      ...normalized,
      id: makeId('res'),
      updatedAt: Date.now(),
    };
  } catch {
    return null;
  }
}

function normalizeResume(input: unknown): ResumeData | null {
  if (!input || typeof input !== 'object') return null;
  const obj = input as Record<string, unknown>;
  if (!obj.basics || typeof obj.basics !== 'object') return null;

  const resumeLang = obj.resumeLang === 'en' ? 'en' : 'zh';
  const defaults = DEFAULT_SECTION_TITLES[resumeLang];
  const rawBasics = obj.basics as Record<string, unknown>;

  const rawOrder = Array.isArray(obj.sectionOrder) ? obj.sectionOrder : ALL_SECTIONS;
  const validOrder = rawOrder.filter((s): s is SectionKey => ALL_SECTIONS.includes(s as SectionKey));
  for (const s of ALL_SECTIONS) {
    if (!validOrder.includes(s)) validOrder.push(s);
  }

  const rawVisible = (obj.visibleSections && typeof obj.visibleSections === 'object'
    ? obj.visibleSections
    : {}) as Record<string, unknown>;

  const rawTitles = (obj.sectionTitles && typeof obj.sectionTitles === 'object'
    ? obj.sectionTitles
    : {}) as Record<string, unknown>;

  const visibleSections = {} as Record<SectionKey, boolean>;
  const sectionTitles = {} as Record<SectionKey, string>;
  for (const key of ALL_SECTIONS) {
    visibleSections[key] = typeof rawVisible[key] === 'boolean' ? (rawVisible[key] as boolean) : true;
    sectionTitles[key] =
      typeof rawTitles[key] === 'string' && (rawTitles[key] as string).trim()
        ? (rawTitles[key] as string)
        : defaults[key];
  }

  const validTemplates: TemplateId[] = [
    'classic',
    'tech',
    'business',
    'academic',
    'sidebar',
    'fresh',
    'compact_pro',
  ];
  const templateId: TemplateId = validTemplates.includes(obj.templateId as TemplateId)
    ? (obj.templateId as TemplateId)
    : 'classic';
  const density =
    obj.density === 'relaxed' || obj.density === 'compact' ? obj.density : 'standard';
  const validTracks: RoleTrack[] = [
    'tech',
    'product',
    'operations',
    'design',
    'law',
    'accounting',
    'finance',
    'general',
  ];
  const roleTrack: RoleTrack = validTracks.includes(obj.roleTrack as RoleTrack)
    ? (obj.roleTrack as RoleTrack)
    : 'general';

  return {
    schemaVersion: 1,
    id: typeof obj.id === 'string' && obj.id ? obj.id : makeId('res'),
    title: typeof obj.title === 'string' && obj.title ? obj.title : resumeLang === 'zh' ? '导入的简历' : 'Imported Resume',
    resumeLang,
    roleTrack,
    careerStage: obj.careerStage === 'experienced' ? 'experienced' : 'campus',
    templateId,
    density,
    isSampleData: Boolean(obj.isSampleData),
    updatedAt: typeof obj.updatedAt === 'number' ? obj.updatedAt : Date.now(),
    sectionOrder: validOrder,
    visibleSections,
    sectionTitles,
    basics: {
      fullName: str(rawBasics.fullName),
      targetRole: str(rawBasics.targetRole),
      phone: str(rawBasics.phone),
      email: str(rawBasics.email),
      location: str(rawBasics.location),
      link: str(rawBasics.link),
      schoolBrief: str(rawBasics.schoolBrief),
      photo:
        typeof rawBasics.photo === 'string' && rawBasics.photo.startsWith('data:image/')
          ? rawBasics.photo
          : '',
      showPhoto: typeof rawBasics.showPhoto === 'boolean' ? rawBasics.showPhoto : true,
      photoShape:
        rawBasics.photoShape === 'rounded' || rawBasics.photoShape === 'circle'
          ? rawBasics.photoShape
          : 'rect',
    },
    education: Array.isArray(obj.education)
      ? obj.education.map((e: Record<string, unknown>) => ({
          id: str(e?.id) || makeId('edu'),
          school: str(e?.school),
          degree: str(e?.degree),
          major: str(e?.major),
          startDate: str(e?.startDate),
          endDate: str(e?.endDate),
          gpaOrRank: str(e?.gpaOrRank),
          highlights: str(e?.highlights),
        }))
      : [],
    internship: Array.isArray(obj.internship)
      ? obj.internship.map((i: Record<string, unknown>) => ({
          id: str(i?.id) || makeId('int'),
          company: str(i?.company),
          role: str(i?.role),
          location: str(i?.location),
          startDate: str(i?.startDate),
          endDate: str(i?.endDate),
          contextLine: str(i?.contextLine),
          bullets: Array.isArray(i?.bullets) ? i.bullets.map(str) : [''],
        }))
      : [],
    projects: Array.isArray(obj.projects)
      ? obj.projects.map((p: Record<string, unknown>) => ({
          id: str(p?.id) || makeId('prj'),
          name: str(p?.name),
          role: str(p?.role),
          techOrContext: str(p?.techOrContext),
          startDate: str(p?.startDate),
          endDate: str(p?.endDate),
          contextLine: str(p?.contextLine),
          bullets: Array.isArray(p?.bullets) ? p.bullets.map(str) : [''],
        }))
      : [],
    campus: Array.isArray(obj.campus)
      ? obj.campus.map((c: Record<string, unknown>) => ({
          id: str(c?.id) || makeId('cmp'),
          organization: str(c?.organization),
          role: str(c?.role),
          startDate: str(c?.startDate),
          endDate: str(c?.endDate),
          bullets: Array.isArray(c?.bullets) ? c.bullets.map(str) : [''],
        }))
      : [],
    skills: Array.isArray(obj.skills)
      ? obj.skills.map((s: Record<string, unknown>) => ({
          id: str(s?.id) || makeId('skl'),
          category: str(s?.category),
          items: str(s?.items),
        }))
      : [],
    summary: str(obj.summary),
  };
}

function str(val: unknown): string {
  return typeof val === 'string' ? val : '';
}
