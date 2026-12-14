import { useEffect, useMemo, useRef, useState } from 'react';
import { DENSITY_LABELS, TEMPLATE_META, UI_TEXT } from '../i18n/translations';
import type { DensityMode, HealthIssue, ResumeData, TemplateId, UILang } from '../types/resume';
import { runResumeHealthCheck } from '../utils/healthCheck';
import { HealthCheckBar } from './HealthCheckBar';
import { ResumeDocument } from './templates/ResumeDocument';

interface PreviewPanelProps {
  uiLang: UILang;
  resume: ResumeData;
  onChangeTemplate: (templateId: TemplateId) => void;
  onChangeDensity: (density: DensityMode) => void;
  onMetricsChange?: (fillPercent: number, issues: HealthIssue[]) => void;
}

const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = 1123;

const TEMPLATES: TemplateId[] = [
  'classic',
  'tech',
  'business',
  'academic',
  'sidebar',
  'fresh',
  'compact_pro',
];
const DENSITIES: DensityMode[] = ['relaxed', 'standard', 'compact'];

export function PreviewPanel({
  uiLang,
  resume,
  onChangeTemplate,
  onChangeDensity,
  onMetricsChange,
}: PreviewPanelProps) {
  const t = UI_TEXT[uiLang];
  const containerRef = useRef<HTMLDivElement>(null);
  const sheetMeasureRef = useRef<HTMLDivElement>(null);

  const [scale, setScale] = useState(0.75);
  const [sheetHeightPx, setSheetHeightPx] = useState(A4_HEIGHT_PX);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateScale = () => {
      const availableWidth = Math.max(280, container.clientWidth - 24);
      setScale(Math.min(1, availableWidth / A4_WIDTH_PX));
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(container);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const sheetEl = sheetMeasureRef.current;
    if (!sheetEl) return;

    const updateHeight = () => {
      const h = sheetEl.scrollHeight || A4_HEIGHT_PX;
      setSheetHeightPx(h);
    };

    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    ro.observe(sheetEl);
    return () => ro.disconnect();
  }, [resume]);

  const rawFillPercent = Math.round((sheetHeightPx / A4_HEIGHT_PX) * 100);
  const fillPercent = sheetHeightPx <= A4_HEIGHT_PX + 4 ? Math.min(100, rawFillPercent) : rawFillPercent;
  const issues = useMemo(
    () => runResumeHealthCheck(resume, fillPercent, uiLang),
    [resume, fillPercent, uiLang],
  );

  useEffect(() => {
    onMetricsChange?.(fillPercent, issues);
  }, [fillPercent, issues, onMetricsChange]);

  return (
    <div className="space-y-3">
      {/* Template & Density Controls */}
      <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-2xs space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-medium text-slate-500 mr-1">{t.templateLabel}:</span>
            {TEMPLATES.map((id) => {
              const active = resume.templateId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeTemplate(id)}
                  title={TEMPLATE_META[uiLang][id].desc}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white shadow-2xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {TEMPLATE_META[uiLang][id].name}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 ml-auto">
            <span className="text-xs font-medium text-slate-500 mr-1">{t.densityLabel}:</span>
            <div className="inline-flex bg-slate-100 rounded-lg p-0.5 border border-slate-200">
              {DENSITIES.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => onChangeDensity(d)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                    resume.density === d
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {DENSITY_LABELS[uiLang][d]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Active template scenario hint */}
        <div className="text-[11px] text-slate-500 flex items-center gap-1.5 border-t border-slate-100 pt-2">
          <span className="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 font-semibold shrink-0">
            {TEMPLATE_META[uiLang][resume.templateId].tag}
          </span>
          <span>{TEMPLATE_META[uiLang][resume.templateId].desc}</span>
        </div>
      </div>

      {/* Health Check & Single-Page Fill Bar */}
      <HealthCheckBar
        uiLang={uiLang}
        fillPercent={fillPercent}
        density={resume.density}
        issues={issues}
        onAutoFitCompact={() => onChangeDensity('compact')}
      />

      {/* Scaled A4 Sheet Viewport */}
      <div
        ref={containerRef}
        className="bg-slate-200/75 rounded-2xl border border-slate-300/80 p-3 flex justify-center overflow-hidden"
      >
        <div
          style={{
            width: `${A4_WIDTH_PX * scale}px`,
            height: `${Math.max(A4_HEIGHT_PX, sheetHeightPx) * scale}px`,
            position: 'relative',
          }}
        >
          <div
            ref={sheetMeasureRef}
            style={{
              width: `${A4_WIDTH_PX}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
            className="shadow-xl relative"
          >
            <ResumeDocument resume={resume} />

            {/* Visual Page 1 Boundary Marker when overflowing */}
            {fillPercent > 100 && (
              <div
                style={{ top: `${A4_HEIGHT_PX}px` }}
                className="absolute left-0 right-0 border-t-2 border-dashed border-rose-500 pointer-events-none flex justify-center"
              >
                <span className="-mt-3 px-2.5 py-0.5 rounded-full bg-rose-600 text-white text-[11px] font-semibold shadow">
                  {t.pageBreakLabel}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Gentle PDF Print Tip */}
      <p className="text-[11px] text-slate-500 text-center px-2">{t.previewPrintTip}</p>
    </div>
  );
}
