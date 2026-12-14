import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Camera,
  ChevronDown,
  ChevronRight,
  Compass,
  Eraser,
  Eye,
  EyeOff,
  Lightbulb,
  Plus,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import { MAJOR_GUIDES } from '../data/majorGuides';
import { makeId } from '../data/presets';
import { SECTION_ANATOMY_TIPS } from '../data/resumeAnatomyTips';
import { ROLE_TRACK_LABELS, UI_TEXT } from '../i18n/translations';
import type {
  CareerStage,
  PhotoShape,
  ResumeData,
  RoleTrack,
  SectionKey,
  UILang,
  WritingHelperTarget,
} from '../types/resume';
import { processPortraitImage } from '../utils/imageUpload';

interface EditorPanelProps {
  uiLang: UILang;
  resume: ResumeData;
  onChange: (updated: ResumeData) => void;
  onClearSample: () => void;
  onOpenWritingHelper: (target: WritingHelperTarget) => void;
  onChangeRoleTrack: (track: RoleTrack) => void;
  onApplyMajorTitles: () => void;
  onChangeCareerStage: (stage: CareerStage) => void;
  onNotify?: (message: string) => void;
}

const TRACK_OPTIONS: RoleTrack[] = [
  'tech',
  'product',
  'operations',
  'design',
  'law',
  'accounting',
  'finance',
  'general',
];

export function EditorPanel({
  uiLang,
  resume,
  onChange,
  onClearSample,
  onOpenWritingHelper,
  onChangeRoleTrack,
  onApplyMajorTitles,
  onChangeCareerStage,
  onNotify,
}: EditorPanelProps) {
  const t = UI_TEXT[uiLang];
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [openTips, setOpenTips] = useState<Record<string, boolean>>({});
  const photoInputRef = useRef<HTMLInputElement>(null);
  const majorGuide = MAJOR_GUIDES[uiLang][resume.roleTrack];
  const majorPlaceholders = majorGuide.placeholders[resume.resumeLang];

  const toggleCollapse = (key: string) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleTip = (key: string) => {
    setOpenTips((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const updateResume = (patch: Partial<ResumeData>) => {
    onChange({ ...resume, ...patch, updatedAt: Date.now() });
  };

  const updateBasics = (field: keyof ResumeData['basics'], value: string) => {
    updateResume({
      basics: { ...resume.basics, [field]: value },
    });
  };

  const handlePhotoUpload = async (file: File) => {
    try {
      const dataUrl = await processPortraitImage(file);
      updateResume({
        basics: {
          ...resume.basics,
          photo: dataUrl,
          showPhoto: true,
          photoShape: resume.basics.photoShape || 'rect',
        },
      });
      onNotify?.(t.toastPhotoUploaded);
    } catch {
      onNotify?.(t.toastPhotoError);
    }
  };

  const moveSection = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= resume.sectionOrder.length) return;
    const nextOrder = [...resume.sectionOrder];
    [nextOrder[index], nextOrder[target]] = [nextOrder[target], nextOrder[index]];
    updateResume({ sectionOrder: nextOrder });
  };

  const toggleSectionVisibility = (key: SectionKey) => {
    updateResume({
      visibleSections: {
        ...resume.visibleSections,
        [key]: !resume.visibleSections[key],
      },
    });
  };

  const updateSectionTitle = (key: SectionKey, title: string) => {
    updateResume({
      sectionTitles: {
        ...resume.sectionTitles,
        [key]: title,
      },
    });
  };

  return (
    <div className="space-y-4 pb-10">
      {/* Sample Data Banner */}
      {resume.isSampleData && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs sm:text-sm font-semibold text-amber-900">
              {t.sampleBannerTitle}
            </div>
            <p className="text-xs text-amber-800 mt-0.5">{t.sampleBannerDesc}</p>
          </div>
          <button
            type="button"
            onClick={onClearSample}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-amber-300 hover:bg-amber-100 text-xs font-semibold text-amber-900 transition cursor-pointer shrink-0"
          >
            <Eraser className="w-3.5 h-3.5" />
            {t.clearSampleBtn}
          </button>
        </div>
      )}

      {/* Major-Specific Optimization Guide */}
      <section className="bg-indigo-50/60 rounded-xl border border-indigo-200/80 overflow-hidden">
        <div className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-indigo-200/70">
          <button
            type="button"
            onClick={() => toggleCollapse('majorGuide')}
            className="flex items-center gap-1.5 font-bold text-indigo-950 text-xs sm:text-sm cursor-pointer"
          >
            {collapsed.majorGuide ? <ChevronRight className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            <Compass className="w-4 h-4 text-indigo-600" />
            {t.majorGuideTitle}
          </button>

          <div className="flex items-center gap-1.5 flex-wrap">
            <div className="inline-flex bg-white rounded-lg p-0.5 border border-indigo-200">
              {(
                [
                  { id: 'campus' as CareerStage, label: t.skeletonCampus },
                  { id: 'experienced' as CareerStage, label: t.skeletonExperienced },
                ] as const
              ).map((sk) => {
                const active = (resume.careerStage || 'campus') === sk.id;
                return (
                  <button
                    key={sk.id}
                    type="button"
                    onClick={() => onChangeCareerStage(sk.id)}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {sk.label}
                  </button>
                );
              })}
            </div>
            <select
              value={resume.roleTrack}
              onChange={(e) => onChangeRoleTrack(e.target.value as RoleTrack)}
              aria-label={t.majorSwitchLabel}
              className="px-2 py-1 text-xs font-medium bg-white border border-indigo-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              {TRACK_OPTIONS.map((track) => (
                <option key={track} value={track}>
                  {ROLE_TRACK_LABELS[uiLang][track].label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={onApplyMajorTitles}
              className="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 hover:bg-indigo-100 text-xs font-semibold text-indigo-700 transition cursor-pointer"
            >
              {t.majorApplyTitlesBtn}
            </button>
          </div>
        </div>

        {!collapsed.majorGuide && (
          <div className="px-4 py-3 space-y-2 text-xs text-slate-700">
            <div className="font-semibold text-indigo-950">{t.majorFocusHeading}：</div>
            <ul className="list-disc pl-4 space-y-1">
              {majorGuide.focusPoints.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
            <div className="pt-1 text-indigo-900 bg-white/80 border border-indigo-100 rounded-lg px-2.5 py-1.5">
              <span className="font-semibold">{t.majorCredentialHeading}：</span>
              {majorGuide.credentialTip}
            </div>
          </div>
        )}
      </section>

      {/* Basics Section */}
      <section className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="px-4 py-3 flex items-center justify-between gap-2 bg-slate-50/80 border-b border-slate-200">
          <button
            type="button"
            onClick={() => toggleCollapse('basics')}
            className="text-left cursor-pointer flex-1 min-w-0"
          >
            <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
              {collapsed.basics ? <ChevronRight className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              {t.basicsTitle}
            </div>
            <div className="text-xs text-slate-500 pl-6">{t.basicsHint}</div>
          </button>

          <button
            type="button"
            onClick={() => toggleTip('basics')}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium transition cursor-pointer shrink-0 ${
              openTips.basics
                ? 'bg-amber-100 text-amber-900'
                : 'text-amber-700 bg-amber-50 hover:bg-amber-100'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5" />
            {t.sectionTipBtn}
          </button>
        </div>

        {openTips.basics && <SectionTipBox uiLang={uiLang} sectionKey="basics" />}

        {!collapsed.basics && (
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Portrait Photo Upload Slot */}
            <div className="sm:col-span-2 p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center gap-4">
              <div
                onClick={() => photoInputRef.current?.click()}
                className={`shrink-0 bg-white border border-dashed border-slate-300 hover:border-indigo-400 flex items-center justify-center overflow-hidden cursor-pointer transition ${
                  resume.basics.photoShape === 'circle'
                    ? 'w-[68px] h-[68px] rounded-full'
                    : resume.basics.photoShape === 'rounded'
                      ? 'w-[62px] h-[86px] rounded-lg'
                      : 'w-[62px] h-[86px] rounded-xs'
                } ${resume.basics.photo && resume.basics.showPhoto === false ? 'opacity-45' : ''}`}
                title={t.photoUploadBtn}
              >
                {resume.basics.photo ? (
                  <img
                    src={resume.basics.photo}
                    alt={t.photoLabel}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center text-slate-400">
                    <User className="w-6 h-6" />
                    <span className="text-[10px] mt-0.5">1寸</span>
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-[200px] space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-800">{t.photoLabel}</span>
                  {resume.basics.photo && (
                    <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={resume.basics.showPhoto !== false}
                        onChange={(e) =>
                          updateResume({
                            basics: { ...resume.basics, showPhoto: e.target.checked },
                          })
                        }
                        className="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      {t.photoShowToggle}
                    </label>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handlePhotoUpload(file);
                      e.target.value = '';
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => photoInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    {resume.basics.photo ? t.photoChangeBtn : t.photoUploadBtn}
                  </button>

                  {resume.basics.photo && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          updateResume({
                            basics: { ...resume.basics, photo: '', showPhoto: true },
                          })
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-xs font-medium text-slate-700 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        {t.photoRemoveBtn}
                      </button>

                      <div className="inline-flex bg-white rounded-lg p-0.5 border border-slate-200 ml-auto">
                        {(
                          [
                            { id: 'rect' as PhotoShape, label: t.photoShapeRect },
                            { id: 'rounded' as PhotoShape, label: t.photoShapeRounded },
                            { id: 'circle' as PhotoShape, label: t.photoShapeCircle },
                          ] as const
                        ).map((shape) => {
                          const active = (resume.basics.photoShape || 'rect') === shape.id;
                          return (
                            <button
                              key={shape.id}
                              type="button"
                              onClick={() =>
                                updateResume({
                                  basics: { ...resume.basics, photoShape: shape.id },
                                })
                              }
                              className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition cursor-pointer ${
                                active
                                  ? 'bg-indigo-600 text-white'
                                  : 'text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              {shape.label}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>

                <p className="text-[11px] text-slate-500 leading-relaxed">{t.photoTip}</p>
              </div>
            </div>

            <FieldInput
              label={t.fullName}
              value={resume.basics.fullName}
              placeholder={t.fullNamePh}
              onChange={(v) => updateBasics('fullName', v)}
            />
            <FieldInput
              label={t.targetRole}
              value={resume.basics.targetRole}
              placeholder={majorPlaceholders.targetRole}
              onChange={(v) => updateBasics('targetRole', v)}
            />
            <label className="block">
              <span className="flex items-center justify-between gap-2 text-xs font-medium text-slate-600 mb-1">
                <span>{t.phone}</span>
                {/^1\d{10}$/.test(resume.basics.phone.trim()) && (
                  <button
                    type="button"
                    onClick={() => {
                      const p = resume.basics.phone.trim();
                      updateBasics('phone', `${p.slice(0, 3)}-${p.slice(3, 7)}-${p.slice(7)}`);
                    }}
                    className="px-1.5 py-0.5 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[10px] font-semibold cursor-pointer"
                  >
                    {t.formatPhoneBtn}
                  </button>
                )}
              </span>
              <input
                type="text"
                value={resume.basics.phone}
                placeholder={t.phonePh}
                onChange={(e) => updateBasics('phone', e.target.value)}
                className="w-full px-2.5 py-1.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </label>
            <FieldInput
              label={t.email}
              value={resume.basics.email}
              placeholder={t.emailPh}
              onChange={(v) => updateBasics('email', v)}
            />
            <FieldInput
              label={t.location}
              value={resume.basics.location}
              placeholder={t.locationPh}
              onChange={(v) => updateBasics('location', v)}
            />
            <FieldInput
              label={t.schoolBrief}
              value={resume.basics.schoolBrief}
              placeholder={t.schoolBriefPh}
              onChange={(v) => updateBasics('schoolBrief', v)}
            />
            <div className="sm:col-span-2">
              <FieldInput
                label={t.link}
                value={resume.basics.link}
                placeholder={t.linkPh}
                onChange={(v) => updateBasics('link', v)}
              />
            </div>
          </div>
        )}
      </section>

      {/* Reorderable & Toggleable 6 Sections */}
      {resume.sectionOrder.map((key, idx) => {
        const isVisible = resume.visibleSections[key];
        const isCollapsed = collapsed[key];

        return (
          <section
            key={key}
            className={`bg-white rounded-xl border transition shadow-2xs overflow-hidden ${
              isVisible ? 'border-slate-200' : 'border-slate-200/70 opacity-75'
            }`}
          >
            {/* Section Header */}
            <div className="px-4 py-2.5 bg-slate-50/80 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-1 min-w-[160px]">
                <button
                  type="button"
                  onClick={() => toggleCollapse(key)}
                  className="p-0.5 text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                <input
                  type="text"
                  value={resume.sectionTitles[key]}
                  onChange={(e) => updateSectionTitle(key, e.target.value)}
                  aria-label={t.customSectionTitle}
                  className="font-bold text-slate-900 text-sm bg-transparent border border-transparent hover:border-slate-300 focus:border-indigo-500 focus:bg-white rounded px-1.5 py-0.5 focus:outline-none w-full max-w-[200px]"
                />
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => toggleTip(key)}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium transition cursor-pointer mr-0.5 ${
                    openTips[key]
                      ? 'bg-amber-100 text-amber-900'
                      : 'text-amber-700 bg-amber-50 hover:bg-amber-100'
                  }`}
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  {t.sectionTipBtn}
                </button>
                <button
                  type="button"
                  onClick={() => moveSection(idx, -1)}
                  disabled={idx === 0}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/60 disabled:opacity-30 cursor-pointer"
                  title={t.moveUp}
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveSection(idx, 1)}
                  disabled={idx === resume.sectionOrder.length - 1}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/60 disabled:opacity-30 cursor-pointer"
                  title={t.moveDown}
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleSectionVisibility(key)}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                    isVisible
                      ? 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100'
                      : 'text-slate-600 bg-slate-200/70 hover:bg-slate-200'
                  }`}
                >
                  {isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  {isVisible ? t.sectionVisible : t.sectionHidden}
                </button>
              </div>
            </div>

            {/* Section Body */}
            {openTips[key] && <SectionTipBox uiLang={uiLang} sectionKey={key} />}

            {!isCollapsed && isVisible && (
              <div className="p-4 space-y-3">
                {key === 'education' && (
                  <>
                    {resume.education.map((edu, eIdx) => (
                      <div key={edu.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50/40 space-y-2.5">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-semibold text-slate-500">#{eIdx + 1}</span>
                          {resume.education.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                updateResume({
                                  education: resume.education.filter((x) => x.id !== edu.id),
                                })
                              }
                              className="text-xs text-rose-600 hover:text-rose-700 inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              {t.removeEntry}
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <FieldInput
                            label={t.school}
                            value={edu.school}
                            placeholder={t.schoolPh}
                            onChange={(v) =>
                              updateResume({
                                education: resume.education.map((x) => (x.id === edu.id ? { ...x, school: v } : x)),
                              })
                            }
                          />
                          <FieldInput
                            label={t.major}
                            value={edu.major}
                            placeholder={t.majorPh}
                            onChange={(v) =>
                              updateResume({
                                education: resume.education.map((x) => (x.id === edu.id ? { ...x, major: v } : x)),
                              })
                            }
                          />
                          <FieldInput
                            label={t.degree}
                            value={edu.degree}
                            placeholder={t.degreePh}
                            onChange={(v) =>
                              updateResume({
                                education: resume.education.map((x) => (x.id === edu.id ? { ...x, degree: v } : x)),
                              })
                            }
                          />
                          <FieldInput
                            label={t.gpaOrRank}
                            value={edu.gpaOrRank}
                            placeholder={t.gpaOrRankPh}
                            onChange={(v) =>
                              updateResume({
                                education: resume.education.map((x) => (x.id === edu.id ? { ...x, gpaOrRank: v } : x)),
                              })
                            }
                          />
                          <FieldInput
                            label={t.startDate}
                            value={edu.startDate}
                            placeholder={t.dateStartPh}
                            onChange={(v) =>
                              updateResume({
                                education: resume.education.map((x) => (x.id === edu.id ? { ...x, startDate: v } : x)),
                              })
                            }
                          />
                          <FieldInput
                            label={t.endDate}
                            value={edu.endDate}
                            placeholder={t.dateEndPh}
                            onChange={(v) =>
                              updateResume({
                                education: resume.education.map((x) => (x.id === edu.id ? { ...x, endDate: v } : x)),
                              })
                            }
                          />
                          <div className="sm:col-span-2">
                            <FieldInput
                              label={t.eduHighlights}
                              value={edu.highlights}
                              placeholder={t.eduHighlightsPh}
                              onChange={(v) =>
                                updateResume({
                                  education: resume.education.map((x) =>
                                    x.id === edu.id ? { ...x, highlights: v } : x,
                                  ),
                                })
                              }
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    <AddEntryButton
                      label={t.addEntry}
                      onClick={() =>
                        updateResume({
                          education: [
                            ...resume.education,
                            {
                              id: makeId('edu'),
                              school: '',
                              degree: '',
                              major: '',
                              startDate: '',
                              endDate: '',
                              gpaOrRank: '',
                              highlights: '',
                            },
                          ],
                        })
                      }
                    />
                  </>
                )}

                {key === 'internship' && (
                  <>
                    {resume.internship.map((item, iIdx) => (
                      <div key={item.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50/40 space-y-2.5">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-semibold text-slate-500">#{iIdx + 1}</span>
                          <button
                            type="button"
                            onClick={() =>
                              updateResume({
                                internship: resume.internship.filter((x) => x.id !== item.id),
                              })
                            }
                            className="text-xs text-rose-600 hover:text-rose-700 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            {t.removeEntry}
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <FieldInput
                            label={t.company}
                            value={item.company}
                            placeholder={t.companyPh}
                            onChange={(v) =>
                              updateResume({
                                internship: resume.internship.map((x) => (x.id === item.id ? { ...x, company: v } : x)),
                              })
                            }
                          />
                          <FieldInput
                            label={t.role}
                            value={item.role}
                            placeholder={t.rolePh}
                            onChange={(v) =>
                              updateResume({
                                internship: resume.internship.map((x) => (x.id === item.id ? { ...x, role: v } : x)),
                              })
                            }
                          />
                          <FieldInput
                            label={t.startDate}
                            value={item.startDate}
                            placeholder={t.dateStartPh}
                            onChange={(v) =>
                              updateResume({
                                internship: resume.internship.map((x) => (x.id === item.id ? { ...x, startDate: v } : x)),
                              })
                            }
                          />
                          <FieldInput
                            label={t.endDate}
                            value={item.endDate}
                            placeholder={t.dateEndPh}
                            onChange={(v) =>
                              updateResume({
                                internship: resume.internship.map((x) => (x.id === item.id ? { ...x, endDate: v } : x)),
                              })
                            }
                          />
                          <div className="sm:col-span-2">
                            <FieldInput
                              label={t.itemLocation}
                              value={item.location}
                              placeholder={t.itemLocationPh}
                              onChange={(v) =>
                                updateResume({
                                  internship: resume.internship.map((x) =>
                                    x.id === item.id ? { ...x, location: v } : x,
                                  ),
                                })
                              }
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <FieldInput
                              label={t.internContextLabel}
                              value={item.contextLine || ''}
                              placeholder={t.internContextPh}
                              onChange={(v) =>
                                updateResume({
                                  internship: resume.internship.map((x) =>
                                    x.id === item.id ? { ...x, contextLine: v } : x,
                                  ),
                                })
                              }
                            />
                          </div>
                        </div>

                        <BulletsEditor
                          uiLang={uiLang}
                          bullets={item.bullets}
                          onChange={(bullets) =>
                            updateResume({
                              internship: resume.internship.map((x) => (x.id === item.id ? { ...x, bullets } : x)),
                            })
                          }
                          onOpenHelper={(bulletIndex) =>
                            onOpenWritingHelper({
                              section: 'internship',
                              itemId: item.id,
                              bulletIndex,
                              initialText:
                                typeof bulletIndex === 'number'
                                  ? item.bullets[bulletIndex] ?? ''
                                  : item.bullets[0] ?? '',
                              initialTab: typeof bulletIndex === 'number' ? 'ai' : 'star',
                            })
                          }
                        />
                      </div>
                    ))}
                    <AddEntryButton
                      label={t.addEntry}
                      onClick={() =>
                        updateResume({
                          internship: [
                            ...resume.internship,
                            {
                              id: makeId('int'),
                              company: '',
                              role: '',
                              location: '',
                              startDate: '',
                              endDate: '',
                              bullets: [''],
                            },
                          ],
                        })
                      }
                    />
                  </>
                )}

                {key === 'projects' && (
                  <>
                    {resume.projects.map((item, pIdx) => (
                      <div key={item.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50/40 space-y-2.5">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-semibold text-slate-500">#{pIdx + 1}</span>
                          <button
                            type="button"
                            onClick={() =>
                              updateResume({
                                projects: resume.projects.filter((x) => x.id !== item.id),
                              })
                            }
                            className="text-xs text-rose-600 hover:text-rose-700 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            {t.removeEntry}
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <FieldInput
                            label={t.projectName}
                            value={item.name}
                            placeholder={majorPlaceholders.projectName}
                            onChange={(v) =>
                              updateResume({
                                projects: resume.projects.map((x) => (x.id === item.id ? { ...x, name: v } : x)),
                              })
                            }
                          />
                          <FieldInput
                            label={t.projectRole}
                            value={item.role}
                            placeholder={t.projectRolePh}
                            onChange={(v) =>
                              updateResume({
                                projects: resume.projects.map((x) => (x.id === item.id ? { ...x, role: v } : x)),
                              })
                            }
                          />
                          <FieldInput
                            label={t.startDate}
                            value={item.startDate}
                            placeholder={t.dateStartPh}
                            onChange={(v) =>
                              updateResume({
                                projects: resume.projects.map((x) => (x.id === item.id ? { ...x, startDate: v } : x)),
                              })
                            }
                          />
                          <FieldInput
                            label={t.endDate}
                            value={item.endDate}
                            placeholder={t.dateEndPh}
                            onChange={(v) =>
                              updateResume({
                                projects: resume.projects.map((x) => (x.id === item.id ? { ...x, endDate: v } : x)),
                              })
                            }
                          />
                          <div className="sm:col-span-2">
                            <FieldInput
                              label={t.techOrContext}
                              value={item.techOrContext}
                              placeholder={t.techOrContextPh}
                              onChange={(v) =>
                                updateResume({
                                  projects: resume.projects.map((x) =>
                                    x.id === item.id ? { ...x, techOrContext: v } : x,
                                  ),
                                })
                              }
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <FieldInput
                              label={t.projectContextLabel}
                              value={item.contextLine || ''}
                              placeholder={t.projectContextPh}
                              onChange={(v) =>
                                updateResume({
                                  projects: resume.projects.map((x) =>
                                    x.id === item.id ? { ...x, contextLine: v } : x,
                                  ),
                                })
                              }
                            />
                          </div>
                        </div>

                        <BulletsEditor
                          uiLang={uiLang}
                          bullets={item.bullets}
                          onChange={(bullets) =>
                            updateResume({
                              projects: resume.projects.map((x) => (x.id === item.id ? { ...x, bullets } : x)),
                            })
                          }
                          onOpenHelper={(bulletIndex) =>
                            onOpenWritingHelper({
                              section: 'projects',
                              itemId: item.id,
                              bulletIndex,
                              initialText:
                                typeof bulletIndex === 'number'
                                  ? item.bullets[bulletIndex] ?? ''
                                  : item.bullets[0] ?? '',
                              initialTab: typeof bulletIndex === 'number' ? 'ai' : 'star',
                            })
                          }
                        />
                      </div>
                    ))}
                    <AddEntryButton
                      label={t.addEntry}
                      onClick={() =>
                        updateResume({
                          projects: [
                            ...resume.projects,
                            {
                              id: makeId('prj'),
                              name: '',
                              role: '',
                              techOrContext: '',
                              startDate: '',
                              endDate: '',
                              bullets: [''],
                            },
                          ],
                        })
                      }
                    />
                  </>
                )}

                {key === 'campus' && (
                  <>
                    {resume.campus.map((item, cIdx) => (
                      <div key={item.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50/40 space-y-2.5">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-semibold text-slate-500">#{cIdx + 1}</span>
                          <button
                            type="button"
                            onClick={() =>
                              updateResume({
                                campus: resume.campus.filter((x) => x.id !== item.id),
                              })
                            }
                            className="text-xs text-rose-600 hover:text-rose-700 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            {t.removeEntry}
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <FieldInput
                            label={t.orgName}
                            value={item.organization}
                            placeholder={t.orgNamePh}
                            onChange={(v) =>
                              updateResume({
                                campus: resume.campus.map((x) => (x.id === item.id ? { ...x, organization: v } : x)),
                              })
                            }
                          />
                          <FieldInput
                            label={t.campusRole}
                            value={item.role}
                            placeholder={t.campusRolePh}
                            onChange={(v) =>
                              updateResume({
                                campus: resume.campus.map((x) => (x.id === item.id ? { ...x, role: v } : x)),
                              })
                            }
                          />
                          <FieldInput
                            label={t.startDate}
                            value={item.startDate}
                            placeholder={t.dateStartPh}
                            onChange={(v) =>
                              updateResume({
                                campus: resume.campus.map((x) => (x.id === item.id ? { ...x, startDate: v } : x)),
                              })
                            }
                          />
                          <FieldInput
                            label={t.endDate}
                            value={item.endDate}
                            placeholder={t.dateEndPh}
                            onChange={(v) =>
                              updateResume({
                                campus: resume.campus.map((x) => (x.id === item.id ? { ...x, endDate: v } : x)),
                              })
                            }
                          />
                        </div>

                        <BulletsEditor
                          uiLang={uiLang}
                          bullets={item.bullets}
                          onChange={(bullets) =>
                            updateResume({
                              campus: resume.campus.map((x) => (x.id === item.id ? { ...x, bullets } : x)),
                            })
                          }
                          onOpenHelper={(bulletIndex) =>
                            onOpenWritingHelper({
                              section: 'campus',
                              itemId: item.id,
                              bulletIndex,
                              initialText:
                                typeof bulletIndex === 'number'
                                  ? item.bullets[bulletIndex] ?? ''
                                  : item.bullets[0] ?? '',
                              initialTab: typeof bulletIndex === 'number' ? 'ai' : 'star',
                            })
                          }
                        />
                      </div>
                    ))}
                    <AddEntryButton
                      label={t.addEntry}
                      onClick={() =>
                        updateResume({
                          campus: [
                            ...resume.campus,
                            {
                              id: makeId('cmp'),
                              organization: '',
                              role: '',
                              startDate: '',
                              endDate: '',
                              bullets: [''],
                            },
                          ],
                        })
                      }
                    />
                  </>
                )}

                {key === 'skills' && (
                  <>
                    {resume.skills.map((skill) => (
                      <div key={skill.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-start">
                        <div className="sm:col-span-4">
                          <FieldInput
                            label={t.skillCategory}
                            value={skill.category}
                            placeholder={t.skillCategoryPh}
                            onChange={(v) =>
                              updateResume({
                                skills: resume.skills.map((x) => (x.id === skill.id ? { ...x, category: v } : x)),
                              })
                            }
                          />
                        </div>
                        <div className="sm:col-span-7">
                          <FieldInput
                            label={t.skillItems}
                            value={skill.items}
                            placeholder={majorPlaceholders.skillItems}
                            onChange={(v) =>
                              updateResume({
                                skills: resume.skills.map((x) => (x.id === skill.id ? { ...x, items: v } : x)),
                              })
                            }
                          />
                        </div>
                        <div className="sm:col-span-1 pt-5 flex justify-end">
                          <button
                            type="button"
                            onClick={() =>
                              updateResume({
                                skills: resume.skills.filter((x) => x.id !== skill.id),
                              })
                            }
                            className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer"
                            title={t.removeEntry}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                    <AddEntryButton
                      label={t.addEntry}
                      onClick={() =>
                        updateResume({
                          skills: [
                            ...resume.skills,
                            {
                              id: makeId('skl'),
                              category: '',
                              items: '',
                            },
                          ],
                        })
                      }
                    />
                  </>
                )}

                {key === 'summary' && (
                  <div className="space-y-2">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenWritingHelper({
                            section: 'summary',
                            initialText: resume.summary,
                            initialTab: 'ai',
                          })
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold transition cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        {t.aiSummaryHelperBtn}
                      </button>
                    </div>
                    <textarea
                      rows={3}
                      value={resume.summary}
                      onChange={(e) => updateResume({ summary: e.target.value })}
                      placeholder={t.summaryPh}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                )}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

function FieldInput({
  label,
  value,
  placeholder,
  onChange,
}: {
  label: string;
  value: string;
  placeholder: string;
  onChange: (val: string) => void;
}) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-slate-600 mb-1">{label}</span>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-2.5 py-1.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
      />
    </label>
  );
}

function BulletsEditor({
  uiLang,
  bullets,
  onChange,
  onOpenHelper,
}: {
  uiLang: UILang;
  bullets: string[];
  onChange: (next: string[]) => void;
  onOpenHelper: (bulletIndex?: number) => void;
}) {
  const t = UI_TEXT[uiLang];

  return (
    <div className="space-y-2 pt-1">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-600">{t.bulletsLabel}</span>
        <button
          type="button"
          onClick={() => onOpenHelper()}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold transition cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {t.starHelperBtn}
        </button>
      </div>

      <div className="space-y-2">
        {bullets.map((bullet, idx) => (
          <div key={idx} className="flex items-start gap-1.5">
            <span className="text-slate-400 text-xs pt-2.5 select-none">•</span>
            <textarea
              rows={2}
              value={bullet}
              placeholder={t.bulletPh}
              onChange={(e) => {
                const next = [...bullets];
                next[idx] = e.target.value;
                onChange(next);
              }}
              className="flex-1 px-2.5 py-1.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-y"
            />
            <button
              type="button"
              onClick={() => onOpenHelper(idx)}
              className="inline-flex items-center gap-1 px-2 py-1 mt-1 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-[11px] font-semibold transition cursor-pointer shrink-0"
              title={t.tabAi}
            >
              <Sparkles className="w-3 h-3" />
              {t.bulletAiBtn}
            </button>
            {bullets.length > 1 && (
              <button
                type="button"
                onClick={() => onChange(bullets.filter((_, i) => i !== idx))}
                className="p-1.5 mt-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                title={t.removeEntry}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onChange([...bullets, ''])}
          className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          {t.addBullet}
        </button>
        <span className="text-[11px] text-slate-400">{t.boldSyntaxTip}</span>
      </div>
    </div>
  );
}

function SectionTipBox({
  uiLang,
  sectionKey,
}: {
  uiLang: UILang;
  sectionKey: SectionKey | 'basics';
}) {
  const t = UI_TEXT[uiLang];
  const tip = SECTION_ANATOMY_TIPS[uiLang][sectionKey];
  return (
    <div className="px-4 py-3 bg-amber-50/70 border-b border-amber-200/80 text-xs space-y-1.5">
      <div className="font-bold text-amber-950">{tip.title}</div>
      <div className="text-amber-900 font-medium">{tip.goldenRule}</div>
      <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
        {tip.bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
      {tip.avoid && (
        <div className="text-rose-700 font-medium pt-0.5">
          {t.sectionTipAvoid}：{tip.avoid}
        </div>
      )}
    </div>
  );
}

function AddEntryButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full py-2 rounded-lg border border-dashed border-slate-300 hover:border-indigo-400 hover:bg-indigo-50/40 text-xs font-semibold text-slate-600 hover:text-indigo-700 inline-flex items-center justify-center gap-1 transition cursor-pointer"
    >
      <Plus className="w-3.5 h-3.5" />
      {label}
    </button>
  );
}
