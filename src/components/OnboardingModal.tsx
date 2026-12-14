import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, FileUp, Sparkles, X } from 'lucide-react';
import { MAJOR_GUIDES } from '../data/majorGuides';
import { ROLE_TRACK_LABELS, TEMPLATE_META, UI_TEXT } from '../i18n/translations';
import type {
  CareerStage,
  OnboardingOptions,
  ResumeLang,
  RoleTrack,
  TemplateId,
  UILang,
} from '../types/resume';

interface OnboardingModalProps {
  uiLang: UILang;
  canClose: boolean;
  onClose: () => void;
  onComplete: (options: OnboardingOptions) => void;
  onImportJsonFile: (file: File) => void;
}

const TRACKS: RoleTrack[] = [
  'tech',
  'product',
  'operations',
  'design',
  'law',
  'accounting',
  'finance',
  'general',
];
const TEMPLATES: TemplateId[] = [
  'classic',
  'tech',
  'business',
  'academic',
  'sidebar',
  'fresh',
  'compact_pro',
];

export function OnboardingModal({
  uiLang,
  canClose,
  onClose,
  onComplete,
  onImportJsonFile,
}: OnboardingModalProps) {
  const t = UI_TEXT[uiLang];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [resumeLang, setResumeLang] = useState<ResumeLang>(uiLang);
  const [roleTrack, setRoleTrack] = useState<RoleTrack>('tech');
  const [careerStage, setCareerStage] = useState<CareerStage>('campus');
  const [hasInternship, setHasInternship] = useState<boolean>(false);
  const [templateId, setTemplateId] = useState<TemplateId>('classic');
  const [prefillSample, setPrefillSample] = useState<boolean>(true);

  const handleSelectTrack = (track: RoleTrack) => {
    setRoleTrack(track);
    setTemplateId(MAJOR_GUIDES[uiLang][track].recommendedTemplate);
  };

  return (
    <div className="no-print fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden my-auto">
        {/* Top Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 px-5 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-200" />
            <h2 className="font-bold text-base sm:text-lg">{t.wizTitle}</h2>
          </div>
          {canClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-white/15 transition cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Step Indicator */}
        <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 text-xs sm:text-sm font-medium">
          {[
            { num: 1 as const, label: t.wizStep1 },
            { num: 2 as const, label: t.wizStep2 },
            { num: 3 as const, label: t.wizStep3 },
          ].map((item) => (
            <button
              key={item.num}
              type="button"
              onClick={() => setStep(item.num)}
              className={`py-2.5 px-2 text-center border-b-2 transition cursor-pointer ${
                step === item.num
                  ? 'border-indigo-600 text-indigo-700 bg-white font-semibold'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Step Body */}
        <div className="p-5 sm:p-6 space-y-5">
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-900 text-base">{t.wizStep1Title}</h3>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-2">
                  {t.wizResumeLang}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(['zh', 'en'] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setResumeLang(lang)}
                      className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                        resumeLang === lang
                          ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-600/20'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-semibold text-sm text-slate-900">
                        {lang === 'zh' ? '中文简历（国内实习/校招）' : 'English Resume (外企 / 海外 / 英文岗)'}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {lang === 'zh' ? '默认中文模块标题与时间格式' : 'Standard English headings & action verbs'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-2">{t.wizTrack}</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {TRACKS.map((track) => {
                    const meta = ROLE_TRACK_LABELS[uiLang][track];
                    const active = roleTrack === track;
                    return (
                      <button
                        key={track}
                        type="button"
                        onClick={() => handleSelectTrack(track)}
                        className={`p-3 rounded-xl border text-left transition cursor-pointer flex items-start justify-between gap-2 ${
                          active
                            ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-600/20'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div>
                          <div className="font-semibold text-sm text-slate-900">{meta.label}</div>
                          <div className="text-xs text-slate-500 mt-0.5">{meta.desc}</div>
                        </div>
                        {active && <Check className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2.5 p-2.5 rounded-lg bg-indigo-50/70 border border-indigo-200/80 text-xs text-indigo-950">
                  <span className="font-semibold">{ROLE_TRACK_LABELS[uiLang][roleTrack].label}：</span>
                  {MAJOR_GUIDES[uiLang][roleTrack].credentialTip}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-900 text-base">{t.wizStep2Title}</h3>
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setCareerStage('campus');
                    setHasInternship(false);
                  }}
                  className={`w-full p-4 rounded-xl border text-left transition cursor-pointer flex items-start justify-between gap-3 ${
                    careerStage === 'campus' && !hasInternship
                      ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-600/20'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="font-semibold text-sm sm:text-base text-slate-900">
                      {t.wizHasInternNo}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-600 mt-1">
                      {t.wizHasInternNoDesc}
                    </div>
                  </div>
                  {careerStage === 'campus' && !hasInternship && (
                    <Check className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCareerStage('campus');
                    setHasInternship(true);
                  }}
                  className={`w-full p-4 rounded-xl border text-left transition cursor-pointer flex items-start justify-between gap-3 ${
                    careerStage === 'campus' && hasInternship
                      ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-600/20'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="font-semibold text-sm sm:text-base text-slate-900">
                      {t.wizHasInternYes}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-600 mt-1">
                      {t.wizHasInternYesDesc}
                    </div>
                  </div>
                  {careerStage === 'campus' && hasInternship && (
                    <Check className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCareerStage('experienced');
                    setHasInternship(true);
                  }}
                  className={`w-full p-4 rounded-xl border text-left transition cursor-pointer flex items-start justify-between gap-3 ${
                    careerStage === 'experienced'
                      ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-600/20'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="font-semibold text-sm sm:text-base text-slate-900">
                      {uiLang === 'zh'
                        ? '社招 / 已有 1 年以上全职工作经验'
                        : 'Experienced (1+ year full-time experience)'}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-600 mt-1">
                      {uiLang === 'zh'
                        ? '自动启用「社招骨架」：顶部放置「个人核心优势 + 工作经历」，教育背景自动移至底部'
                        : 'Uses Experienced skeleton: spotlights Core Highlights & Work Experience at the top'}
                    </div>
                  </div>
                  {careerStage === 'experienced' && (
                    <Check className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                  )}
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-900 text-base">{t.wizStep3Title}</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[300px] overflow-y-auto pr-1">
                {TEMPLATES.map((id) => {
                  const meta = TEMPLATE_META[uiLang][id];
                  const active = templateId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setTemplateId(id)}
                      className={`p-3 rounded-xl border text-left transition cursor-pointer flex items-start gap-2.5 ${
                        active
                          ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-600/20'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <TemplateMiniThumbnail id={id} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1 flex-wrap">
                          <span className="font-semibold text-xs sm:text-sm text-slate-900">
                            {meta.name}
                          </span>
                          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-700 shrink-0">
                            {meta.tag}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                          {meta.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer hover:bg-slate-100/70 transition">
                <input
                  type="checkbox"
                  checked={prefillSample}
                  onChange={(e) => setPrefillSample(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <div>
                  <div className="font-semibold text-sm text-slate-900">{t.wizPrefillLabel}</div>
                  <div className="text-xs text-slate-600 mt-0.5">{t.wizPrefillDesc}</div>
                </div>
              </label>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  onImportJsonFile(file);
                  onClose();
                }
                e.target.value = '';
              }}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-indigo-700 transition cursor-pointer"
            >
              <FileUp className="w-3.5 h-3.5" />
              {t.wizImportShortcut}
            </button>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-medium text-slate-700 transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                {t.wizBack}
              </button>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
              >
                {t.wizNext}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  onComplete({
                    resumeLang,
                    roleTrack,
                    careerStage,
                    hasInternship,
                    templateId,
                    prefillSample,
                  })
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition cursor-pointer"
              >
                <Check className="w-4 h-4" />
                {t.wizFinish}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function TemplateMiniThumbnail({ id }: { id: TemplateId }) {
  return (
    <div className="w-9 h-12 rounded border border-slate-300 bg-white shrink-0 overflow-hidden flex flex-col p-1 gap-0.5 shadow-2xs">
      {id === 'sidebar' ? (
        <div className="flex-1 grid grid-cols-3 gap-0.5 h-full">
          <div className="col-span-1 bg-slate-200 rounded-[1px] p-0.5 flex flex-col gap-0.5">
            <div className="w-2 h-2 rounded-full bg-slate-400 mx-auto" />
            <div className="h-0.5 bg-slate-400 w-full" />
            <div className="h-0.5 bg-slate-300 w-3/4" />
          </div>
          <div className="col-span-2 flex flex-col gap-1 pt-0.5">
            <div className="h-1 bg-slate-700 w-3/4" />
            <div className="h-0.5 bg-slate-300 w-full" />
            <div className="h-0.5 bg-slate-300 w-5/6" />
            <div className="h-0.5 bg-slate-300 w-full" />
          </div>
        </div>
      ) : id === 'fresh' ? (
        <>
          <div className="h-1 bg-teal-600 -mx-1 -mt-1 mb-0.5" />
          <div className="h-2 bg-teal-50 rounded-[1px] border border-teal-200" />
          <div className="h-1 w-4 bg-teal-200 rounded-full mt-0.5" />
          <div className="h-0.5 bg-slate-300 w-full" />
          <div className="h-0.5 bg-slate-300 w-4/5" />
        </>
      ) : id === 'tech' ? (
        <>
          <div className="border-b border-indigo-600 pb-0.5">
            <div className="h-1 w-5 bg-slate-800" />
          </div>
          <div className="flex items-center gap-0.5 mt-0.5">
            <div className="w-0.5 h-1.5 bg-indigo-600" />
            <div className="h-0.5 w-4 bg-indigo-900" />
          </div>
          <div className="h-0.5 bg-slate-300 w-full" />
          <div className="h-0.5 bg-slate-300 w-5/6" />
        </>
      ) : id === 'business' ? (
        <>
          <div className="border-b border-slate-900 pb-0.5 flex justify-between">
            <div className="h-1 w-4 bg-slate-900" />
            <div className="h-1 w-2 bg-slate-400" />
          </div>
          <div className="h-1 bg-slate-200 border-l-2 border-slate-800 mt-0.5" />
          <div className="h-0.5 bg-slate-300 w-full" />
          <div className="h-0.5 bg-slate-300 w-4/5" />
        </>
      ) : id === 'academic' ? (
        <>
          <div className="border-b-2 border-double border-slate-800 pb-0.5 flex flex-col items-center">
            <div className="h-1 w-4 bg-slate-900" />
          </div>
          <div className="h-0.5 w-full border-b border-slate-700 mt-0.5" />
          <div className="h-0.5 bg-slate-300 w-full" />
          <div className="h-0.5 bg-slate-300 w-5/6" />
        </>
      ) : id === 'compact_pro' ? (
        <>
          <div className="border-b border-slate-900 pb-0.5">
            <div className="h-1 w-5 bg-slate-900" />
          </div>
          <div className="h-0.5 bg-slate-800 w-full mt-0.5" />
          <div className="h-0.5 bg-slate-400 w-full" />
          <div className="h-0.5 bg-slate-400 w-full" />
          <div className="h-0.5 bg-slate-800 w-full mt-0.5" />
          <div className="h-0.5 bg-slate-400 w-full" />
        </>
      ) : (
        <>
          <div className="flex flex-col items-center pb-0.5">
            <div className="h-1 w-4 bg-slate-900" />
            <div className="h-0.5 w-6 bg-slate-400 mt-0.5" />
          </div>
          <div className="h-0.5 w-full border-b border-slate-800" />
          <div className="h-0.5 bg-slate-300 w-full mt-0.5" />
          <div className="h-0.5 bg-slate-300 w-5/6" />
        </>
      )}
    </div>
  );
}
