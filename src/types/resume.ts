export type UILang = 'zh' | 'en';
export type ResumeLang = 'zh' | 'en';
export type TemplateId =
  | 'classic'
  | 'tech'
  | 'business'
  | 'academic'
  | 'sidebar'
  | 'fresh'
  | 'compact_pro';
export type DensityMode = 'relaxed' | 'standard' | 'compact';
export type RoleTrack =
  | 'tech'
  | 'product'
  | 'operations'
  | 'design'
  | 'law'
  | 'accounting'
  | 'finance'
  | 'general';

export type SectionKey =
  | 'education'
  | 'internship'
  | 'projects'
  | 'campus'
  | 'skills'
  | 'summary';

export type PhotoShape = 'rect' | 'rounded' | 'circle';

export interface BasicsInfo {
  fullName: string;
  targetRole: string;
  phone: string;
  email: string;
  location: string;
  link: string;
  schoolBrief: string;
  photo?: string;
  showPhoto?: boolean;
  photoShape?: PhotoShape;
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  major: string;
  startDate: string;
  endDate: string;
  gpaOrRank: string;
  highlights: string;
}

export type CareerStage = 'campus' | 'experienced';

export interface InternshipItem {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  contextLine?: string;
  bullets: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  techOrContext: string;
  startDate: string;
  endDate: string;
  contextLine?: string;
  bullets: string[];
}

export interface CampusItem {
  id: string;
  organization: string;
  role: string;
  startDate: string;
  endDate: string;
  bullets: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string;
}

export interface ResumeData {
  schemaVersion: 1;
  id: string;
  title: string;
  resumeLang: ResumeLang;
  roleTrack: RoleTrack;
  careerStage?: CareerStage;
  templateId: TemplateId;
  density: DensityMode;
  isSampleData: boolean;
  updatedAt: number;
  sectionOrder: SectionKey[];
  visibleSections: Record<SectionKey, boolean>;
  sectionTitles: Record<SectionKey, string>;
  basics: BasicsInfo;
  education: EducationItem[];
  internship: InternshipItem[];
  projects: ProjectItem[];
  campus: CampusItem[];
  skills: SkillGroup[];
  summary: string;
}

export interface AppState {
  uiLang: UILang;
  activeResumeId: string;
  hasCompletedOnboarding: boolean;
  resumes: ResumeData[];
}

export interface OnboardingOptions {
  resumeLang: ResumeLang;
  roleTrack: RoleTrack;
  careerStage: CareerStage;
  hasInternship: boolean;
  templateId: TemplateId;
  prefillSample: boolean;
}

export interface WritingHelperTarget {
  section: 'internship' | 'projects' | 'campus' | 'summary';
  itemId?: string;
  bulletIndex?: number;
  initialText?: string;
  initialTab?: 'ai' | 'star' | 'verbs' | 'examples';
}

export type HealthIssueSeverity = 'error' | 'warning' | 'tip';

export interface HealthIssue {
  id: string;
  severity: HealthIssueSeverity;
  message: string;
  section?: SectionKey | 'basics';
}
