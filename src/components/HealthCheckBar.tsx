import { useState } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, ChevronDown, ChevronUp, Info, Minimize2 } from 'lucide-react';
import { UI_TEXT } from '../i18n/translations';
import type { DensityMode, HealthIssue, UILang } from '../types/resume';

interface HealthCheckBarProps {
  uiLang: UILang;
  fillPercent: number;
  density: DensityMode;
  issues: HealthIssue[];
  onAutoFitCompact: () => void;
}

export function HealthCheckBar({
  uiLang,
  fillPercent,
  density,
  issues,
  onAutoFitCompact,
}: HealthCheckBarProps) {
  const t = UI_TEXT[uiLang];
  const [expanded, setExpanded] = useState(false);

  const isOverflow = fillPercent > 100;
  const isSparse = fillPercent > 0 && fillPercent < 48;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
      <div className="px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
        {/* Left: Page Fill Indicator */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-slate-500 font-medium">{t.pageFillLabel}:</span>
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
              isOverflow
                ? 'bg-rose-50 text-rose-700 border border-rose-200'
                : isSparse
                  ? 'bg-amber-50 text-amber-700 border border-amber-200'
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            }`}
          >
            {isOverflow ? (
              <AlertTriangle className="w-3.5 h-3.5" />
            ) : (
              <CheckCircle2 className="w-3.5 h-3.5" />
            )}
            {fillPercent}% ·{' '}
            {isOverflow ? t.overflowWarn : isSparse ? t.tooSparse : t.singlePageOk}
          </span>

          {isOverflow && density !== 'compact' && (
            <button
              type="button"
              onClick={onAutoFitCompact}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition cursor-pointer"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              {t.autoFitBtn}
            </button>
          )}
        </div>

        {/* Right: Health Check Accordion Trigger */}
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-indigo-700 transition cursor-pointer"
        >
          <span>
            {t.healthCheckTitle}:{' '}
            <strong className={issues.length === 0 ? 'text-emerald-700' : 'text-amber-700'}>
              {issues.length === 0 ? 'OK' : `${issues.length} ${t.healthIssuesCount}`}
            </strong>
          </span>
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {expanded && (
        <div className="px-3.5 py-2.5 bg-slate-50 border-t border-slate-200 space-y-1.5">
          {issues.length === 0 ? (
            <div className="text-xs text-emerald-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {t.healthAllGood}
            </div>
          ) : (
            issues.map((issue) => (
              <div
                key={issue.id}
                className={`text-xs flex items-start gap-2 ${
                  issue.severity === 'error'
                    ? 'text-rose-700'
                    : issue.severity === 'warning'
                      ? 'text-amber-800'
                      : 'text-slate-700'
                }`}
              >
                {issue.severity === 'error' ? (
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                ) : issue.severity === 'warning' ? (
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                ) : (
                  <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-indigo-600" />
                )}
                <span>{issue.message}</span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
