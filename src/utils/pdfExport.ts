import type { ResumeData } from '../types/resume';

export function buildPdfFilename(resume: ResumeData): string {
  const name = resume.basics.fullName.trim();
  const role = resume.basics.targetRole.trim();
  const school = resume.education[0]?.school.trim() || '';

  const parts =
    resume.resumeLang === 'zh'
      ? [name || '我的姓名', role || '实习岗位', school, '实习简历'].filter(Boolean)
      : [name || 'MyName', role || 'Intern', school, 'Resume'].filter(Boolean);

  return parts
    .join('-')
    .replace(/[\\/:*?"<>|]/g, '-')
    .replace(/\s+/g, '_');
}

declare global {
  interface Window {
    tResumeDesktop?: {
      isElectron: boolean;
      exportPdf: (
        suggestedFilename: string,
      ) => Promise<{ ok: boolean; cancelled: boolean; filePath?: string; error?: string }>;
    };
  }
}

export interface PdfExportOutcome {
  mode: 'desktop' | 'browser';
  saved: boolean;
  filePath?: string;
}

export async function exportResumeToPdf(resume: ResumeData): Promise<PdfExportOutcome> {
  const targetFilename = buildPdfFilename(resume);

  // Native Electron A4 vector PDF export (bypasses browser print dialog)
  if (typeof window !== 'undefined' && window.tResumeDesktop?.exportPdf) {
    const res = await window.tResumeDesktop.exportPdf(targetFilename);
    return {
      mode: 'desktop',
      saved: Boolean(res.ok),
      filePath: res.filePath,
    };
  }

  const originalTitle = document.title;
  document.title = targetFilename;

  const restoreTitle = () => {
    document.title = originalTitle;
    window.removeEventListener('afterprint', restoreTitle);
  };

  window.addEventListener('afterprint', restoreTitle);
  window.print();
  return { mode: 'browser', saved: true };
}
