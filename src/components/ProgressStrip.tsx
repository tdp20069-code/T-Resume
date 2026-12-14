import { BookOpen, CheckCircle2, Circle, X } from 'lucide-react';
import { UI_TEXT } from '../i18n/translations';
import type { ResumeData, UILang } from '../types/resume';

interface ProgressStripProps {
  uiLang: UILang;
  resume: ResumeData;
  fillPercent: number;
  onOpenGuide: () => void;
  onExportPdf: () => void;
  onDismiss: () => void;
}

export function ProgressStrip({
  uiLang,
  resume,
  fillPercent,
  onOpenGuide,
  onExportPdf,
  onDismiss,
}: ProgressStripProps) {
  const t = UI_TEXT[uiLang];

  const hasBasics = Boolean(
    resume.basics.fullName.trim() && (resume.basics.phone.trim() || resume.basics.email.trim()),
  );
  const bulletCount = [
    ...(resume.visibleSections.internship ? resume.internship.flatMap((i) => i.bullets) : []),
    ...(resume.visibleSections.projects ? resume.projects.flatMap((p) => p.bullets) : []),
    ...(resume.visibleSections.campus ? resume.campus.flatMap((c) => c.bullets) : []),
  ].filter((b) => b.trim()).length;
  const hasExperiences = bulletCount >= 2;
  const fitsOnePage = fillPercent >= 45 && fillPercent <= 100;

  const steps = [
    { label: t.progressStep1, done: hasBasics },
    { label: t.progressStep2, done: hasExperiences },
    { label: t.progressStep3, done: fitsOnePage },
  ];

  return (
    <div className="no-print bg-indigo-50/70 border-b border-indigo-100 px-3 sm:px-5 py-1.5">
      <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          {steps.map((s) => (
            <div
              key={s.label}
              className={`inline-flex items-center gap-1.5 font-medium ${
                s.done ? 'text-emerald-700' : 'text-slate-600'
              }`}
            >
              {s.done ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              ) : (
                <Circle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              )}
              <span>{s.label}</span>
            </div>
          ))}
          <button
            type="button"
            onClick={onExportPdf}
            className="inline-flex items-center gap-1 font-semibold text-indigo-700 hover:text-indigo-900 underline underline-offset-2 cursor-pointer"
          >
            {t.progressStep4}
          </button>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={onOpenGuide}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-indigo-200 hover:bg-indigo-100/60 text-[11px] font-semibold text-indigo-700 transition cursor-pointer"
          >
            <BookOpen className="w-3 h-3" />
            {t.progressGuideBtn}
          </button>
          <button
            type="button"
            onClick={onDismiss}
            className="p-0.5 rounded text-slate-400 hover:text-slate-700 cursor-pointer"
            aria-label="Dismiss"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
