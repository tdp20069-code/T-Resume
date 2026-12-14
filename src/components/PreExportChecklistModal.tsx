import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Download, FileCheck2, Sparkles, X } from 'lucide-react';
import { PRE_EXPORT_CHECKLIST } from '../data/resumeAnatomyTips';
import { UI_TEXT } from '../i18n/translations';
import type { HealthIssue, ResumeData, UILang } from '../types/resume';
import { buildPdfFilename } from '../utils/pdfExport';

interface PreExportChecklistModalProps {
  uiLang: UILang;
  resume: ResumeData;
  fillPercent: number;
  issues: HealthIssue[];
  onCancel: () => void;
  onConfirmExport: (skipRestOfSession: boolean) => void;
}

export function PreExportChecklistModal({
  uiLang,
  resume,
  fillPercent,
  issues,
  onCancel,
  onConfirmExport,
}: PreExportChecklistModalProps) {
  const t = UI_TEXT[uiLang];
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [skipSession, setSkipSession] = useState(false);

  const items = PRE_EXPORT_CHECKLIST[uiLang];
  const filename = `${buildPdfFilename(resume)}.pdf`;
  const errorOrWarnCount = issues.filter((i) => i.severity !== 'tip').length;

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="no-print fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden my-auto">
        <div className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-3 bg-indigo-50/70">
          <div>
            <h2 className="font-bold text-slate-900 text-base sm:text-lg flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-indigo-600" />
              {t.preExportTitle}
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">{t.preExportSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Status Summary + Filename */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-slate-500 font-medium">{t.preExportFilenameLabel}:</span>
              <span className="font-mono font-semibold text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-200 break-all">
                {filename}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-semibold ${
                  fillPercent > 100
                    ? 'bg-rose-100 text-rose-800'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {fillPercent > 100 ? (
                  <AlertTriangle className="w-3.5 h-3.5" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                )}
                {t.pageFillLabel}: {fillPercent}%
              </span>
              {errorOrWarnCount > 0 && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {errorOrWarnCount} {t.healthIssuesCount}
                </span>
              )}
            </div>
          </div>

          {/* 5-Second Checklist */}
          <div className="space-y-2">
            {items.map((item) => {
              const checked = Boolean(checkedIds[item.id]);
              return (
                <label
                  key={item.id}
                  className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition ${
                    item.isSoulQuestion
                      ? 'bg-indigo-50/70 border-indigo-200 hover:bg-indigo-50'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleItem(item.id)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <div className="text-xs leading-relaxed">
                    <div className="font-semibold text-slate-900 flex items-center gap-1">
                      {item.isSoulQuestion && <Sparkles className="w-3.5 h-3.5 text-indigo-600" />}
                      {item.title}
                    </div>
                    <div className="text-slate-600 mt-0.5">{item.detail}</div>
                  </div>
                </label>
              );
            })}
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-500 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={skipSession}
              onChange={(e) => setSkipSession(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600"
            />
            {t.preExportSkipCheck}
          </label>
        </div>

        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs sm:text-sm font-medium text-slate-700 transition cursor-pointer"
          >
            {t.preExportCancel}
          </button>
          <button
            type="button"
            onClick={() => onConfirmExport(skipSession)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition cursor-pointer"
          >
            <Download className="w-4 h-4" />
            {t.preExportConfirm}
          </button>
        </div>
      </div>
    </div>
  );
}
