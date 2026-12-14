import { useCallback, useEffect, useState } from 'react';
import { AiSettingsModal } from './components/AiSettingsModal';
import { BeginnerGuideModal } from './components/BeginnerGuideModal';
import { EditorPanel } from './components/EditorPanel';
import { Header } from './components/Header';
import { OnboardingModal } from './components/OnboardingModal';
import { PreExportChecklistModal } from './components/PreExportChecklistModal';
import { PreviewPanel } from './components/PreviewPanel';
import { ProgressStrip } from './components/ProgressStrip';
import { ResumeManagerModal } from './components/ResumeManagerModal';
import { ResumeDocument } from './components/templates/ResumeDocument';
import { WritingHelperDrawer } from './components/WritingHelperDrawer';
import { getRecommendedSectionTitles } from './data/majorGuides';
import {
  applyCareerSkeleton,
  applyTrackSectionTitles,
  clearSampleContentFromResume,
  createResumeFromOnboarding,
} from './data/presets';
import { DEFAULT_SECTION_TITLES, UI_TEXT } from './i18n/translations';
import type { AiConfig } from './types/ai';
import type {
  AppState,
  CareerStage,
  HealthIssue,
  OnboardingOptions,
  ResumeData,
  ResumeLang,
  RoleTrack,
  WritingHelperTarget,
} from './types/resume';
import { isAiConfigured, loadAiConfig, saveAiConfig } from './utils/aiClient';
import { exportResumeToPdf } from './utils/pdfExport';
import {
  duplicateResume,
  exportResumeJson,
  loadAppState,
  parseAndValidateResumeJson,
  saveAppState,
} from './utils/storage';

export function App() {
  const [appState, setAppState] = useState<AppState>(() => loadAppState());
  const [aiConfig, setAiConfig] = useState<AiConfig>(() => loadAiConfig());
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => !loadAppState().hasCompletedOnboarding);
  const [showManager, setShowManager] = useState<boolean>(false);
  const [showAiSettings, setShowAiSettings] = useState<boolean>(false);
  const [showGuide, setShowGuide] = useState<boolean>(false);
  const [showProgressStrip, setShowProgressStrip] = useState<boolean>(true);
  const [showPreExport, setShowPreExport] = useState<boolean>(false);
  const [skipPreExport, setSkipPreExport] = useState<boolean>(false);
  const [liveFillPercent, setLiveFillPercent] = useState<number>(85);
  const [liveIssues, setLiveIssues] = useState<HealthIssue[]>([]);
  const [helperTarget, setHelperTarget] = useState<WritingHelperTarget | null>(null);
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');
  const [toast, setToast] = useState<string | null>(null);

  const handleMetricsChange = useCallback((fillPercent: number, issues: HealthIssue[]) => {
    setLiveFillPercent(fillPercent);
    setLiveIssues(issues);
  }, []);

  const t = UI_TEXT[appState.uiLang];

  const activeResume =
    appState.resumes.find((r) => r.id === appState.activeResumeId) || appState.resumes[0];

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const updateActiveResume = (updated: ResumeData) => {
    setAppState((prev) => ({
      ...prev,
      resumes: prev.resumes.map((r) => (r.id === updated.id ? updated : r)),
    }));
  };

  const handleToggleUiLang = () => {
    setAppState((prev) => ({
      ...prev,
      uiLang: prev.uiLang === 'zh' ? 'en' : 'zh',
    }));
  };

  const handleChangeResumeLang = (nextLang: ResumeLang) => {
    if (activeResume.resumeLang === nextLang) return;
    const prevDefaults = DEFAULT_SECTION_TITLES[activeResume.resumeLang];
    const prevMajorDefaults = getRecommendedSectionTitles(activeResume.roleTrack, activeResume.resumeLang);
    const nextMajorDefaults = getRecommendedSectionTitles(activeResume.roleTrack, nextLang);
    const nextTitles = { ...activeResume.sectionTitles };

    (Object.keys(nextTitles) as Array<keyof typeof nextTitles>).forEach((k) => {
      if (nextTitles[k] === prevDefaults[k] || nextTitles[k] === prevMajorDefaults[k]) {
        nextTitles[k] = nextMajorDefaults[k];
      }
    });

    updateActiveResume({
      ...activeResume,
      resumeLang: nextLang,
      sectionTitles: nextTitles,
      updatedAt: Date.now(),
    });
  };

  const handleCompleteOnboarding = (options: OnboardingOptions) => {
    const newResume = createResumeFromOnboarding(options, appState.resumes.length + 1);
    setAppState((prev) => {
      // If user hasn't edited the initial auto-generated starter yet, replace it cleanly
      const shouldReplaceInitial = !prev.hasCompletedOnboarding && prev.resumes.length === 1;
      const nextResumes = shouldReplaceInitial ? [newResume] : [newResume, ...prev.resumes];
      return {
        ...prev,
        hasCompletedOnboarding: true,
        activeResumeId: newResume.id,
        resumes: nextResumes,
      };
    });
    setShowOnboarding(false);
  };

  const handleImportJsonFile = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = parseAndValidateResumeJson(text);
      if (!parsed) {
        showToast(t.toastImportError);
        return;
      }
      setAppState((prev) => ({
        ...prev,
        hasCompletedOnboarding: true,
        activeResumeId: parsed.id,
        resumes: [parsed, ...prev.resumes],
      }));
      showToast(t.toastImportedJson);
    } catch {
      showToast(t.toastImportError);
    }
  };

  const handleReplaceText = (text: string, target: WritingHelperTarget) => {
    const { section, itemId, bulletIndex } = target;
    if (section === 'summary') {
      updateActiveResume({
        ...activeResume,
        summary: text,
        updatedAt: Date.now(),
      });
      showToast(t.toastAiReplaced);
      return;
    }

    const replaceAt = (bullets: string[]): string[] => {
      if (typeof bulletIndex === 'number' && bulletIndex >= 0 && bulletIndex < bullets.length) {
        const next = [...bullets];
        next[bulletIndex] = text;
        return next;
      }
      const emptyIdx = bullets.findIndex((b) => !b.trim());
      if (emptyIdx !== -1) {
        const next = [...bullets];
        next[emptyIdx] = text;
        return next;
      }
      return [...bullets, text];
    };

    if (section === 'internship') {
      updateActiveResume({
        ...activeResume,
        internship: activeResume.internship.map((i) =>
          i.id === itemId ? { ...i, bullets: replaceAt(i.bullets) } : i,
        ),
        updatedAt: Date.now(),
      });
    } else if (section === 'projects') {
      updateActiveResume({
        ...activeResume,
        projects: activeResume.projects.map((p) =>
          p.id === itemId ? { ...p, bullets: replaceAt(p.bullets) } : p,
        ),
        updatedAt: Date.now(),
      });
    } else if (section === 'campus') {
      updateActiveResume({
        ...activeResume,
        campus: activeResume.campus.map((c) =>
          c.id === itemId ? { ...c, bullets: replaceAt(c.bullets) } : c,
        ),
        updatedAt: Date.now(),
      });
    }
    showToast(t.toastAiReplaced);
  };

  const handleInsertNewBullet = (text: string, target: WritingHelperTarget) => {
    const { section, itemId } = target;
    const appendBullet = (bullets: string[]): string[] => {
      const emptyIdx = bullets.findIndex((b) => !b.trim());
      if (emptyIdx !== -1) {
        const next = [...bullets];
        next[emptyIdx] = text;
        return next;
      }
      return [...bullets, text];
    };

    if (section === 'internship') {
      updateActiveResume({
        ...activeResume,
        internship: activeResume.internship.map((i) =>
          i.id === itemId ? { ...i, bullets: appendBullet(i.bullets) } : i,
        ),
        updatedAt: Date.now(),
      });
    } else if (section === 'projects') {
      updateActiveResume({
        ...activeResume,
        projects: activeResume.projects.map((p) =>
          p.id === itemId ? { ...p, bullets: appendBullet(p.bullets) } : p,
        ),
        updatedAt: Date.now(),
      });
    } else if (section === 'campus') {
      updateActiveResume({
        ...activeResume,
        campus: activeResume.campus.map((c) =>
          c.id === itemId ? { ...c, bullets: appendBullet(c.bullets) } : c,
        ),
        updatedAt: Date.now(),
      });
    }
    showToast(t.toastInsertedBullet);
  };

  const runPdfExport = async () => {
    if (!window.tResumeDesktop?.isElectron) {
      showToast(t.toastPdfHint);
    }
    const outcome = await exportResumeToPdf(activeResume);
    if (outcome.mode === 'desktop' && outcome.saved && outcome.filePath) {
      showToast(
        appState.uiLang === 'zh'
          ? `已导出 PDF 至：${outcome.filePath}`
          : `Saved PDF to: ${outcome.filePath}`,
      );
    }
  };

  return (
    <>
      {/* Screen UI (hidden when printing) */}
      <div className="no-print min-h-screen flex flex-col bg-slate-100">
        <Header
          uiLang={appState.uiLang}
          activeResume={activeResume}
          aiConfigured={isAiConfigured(aiConfig)}
          onToggleUiLang={handleToggleUiLang}
          onChangeResumeLang={handleChangeResumeLang}
          onOpenManager={() => setShowManager(true)}
          onOpenWizard={() => setShowOnboarding(true)}
          onOpenAiSettings={() => setShowAiSettings(true)}
          onOpenGuide={() => setShowGuide(true)}
          onExportJson={() => {
            exportResumeJson(activeResume);
            showToast(t.toastExportedJson);
          }}
          onImportJsonFile={handleImportJsonFile}
          onExportPdf={() => {
            if (skipPreExport) {
              void runPdfExport();
            } else {
              setShowPreExport(true);
            }
          }}
        />

        {/* Beginner 4-Step Live Progress Strip */}
        {showProgressStrip && (
          <ProgressStrip
            uiLang={appState.uiLang}
            resume={activeResume}
            fillPercent={liveFillPercent}
            onOpenGuide={() => setShowGuide(true)}
            onExportPdf={() => {
              if (skipPreExport) {
                void runPdfExport();
              } else {
                setShowPreExport(true);
              }
            }}
            onDismiss={() => setShowProgressStrip(false)}
          />
        )}

        {/* Mobile Edit / Preview Switcher */}
        <div className="lg:hidden sticky top-[57px] z-20 bg-white border-b border-slate-200 px-3 py-2 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setMobileTab('edit')}
            className={`py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              mobileTab === 'edit'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700'
            }`}
          >
            {t.mobileTabEdit}
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('preview')}
            className={`py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              mobileTab === 'preview'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700'
            }`}
          >
            {t.mobileTabPreview}
          </button>
        </div>

        {/* Main Workspace */}
        <main className="flex-1 max-w-[1600px] w-full mx-auto px-3 sm:px-5 py-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className={`lg:col-span-6 ${mobileTab === 'edit' ? 'block' : 'hidden lg:block'}`}>
            <EditorPanel
              uiLang={appState.uiLang}
              resume={activeResume}
              onChange={updateActiveResume}
              onClearSample={() => {
                updateActiveResume(clearSampleContentFromResume(activeResume));
                showToast(t.toastClearedSample);
              }}
              onOpenWritingHelper={(target) => setHelperTarget(target)}
              onChangeRoleTrack={(track: RoleTrack) => {
                updateActiveResume({
                  ...activeResume,
                  roleTrack: track,
                  updatedAt: Date.now(),
                });
                showToast(t.toastSwitchedMajor);
              }}
              onApplyMajorTitles={() => {
                updateActiveResume(applyTrackSectionTitles(activeResume, activeResume.roleTrack));
                showToast(t.toastAppliedMajorTitles);
              }}
              onChangeCareerStage={(stage: CareerStage) => {
                updateActiveResume(applyCareerSkeleton(activeResume, stage));
                showToast(t.toastSwitchedSkeleton);
              }}
              onNotify={showToast}
            />
          </div>

          <div
            className={`lg:col-span-6 lg:sticky lg:top-[73px] ${
              mobileTab === 'preview' ? 'block' : 'hidden lg:block'
            }`}
          >
            <PreviewPanel
              uiLang={appState.uiLang}
              resume={activeResume}
              onChangeTemplate={(templateId) =>
                updateActiveResume({ ...activeResume, templateId, updatedAt: Date.now() })
              }
              onChangeDensity={(density) => {
                updateActiveResume({ ...activeResume, density, updatedAt: Date.now() });
                if (density === 'compact') {
                  showToast(t.toastAutoFitted);
                }
              }}
              onMetricsChange={handleMetricsChange}
            />
          </div>
        </main>

        {/* Modals & Drawers */}
        {showOnboarding && (
          <OnboardingModal
            uiLang={appState.uiLang}
            canClose={appState.hasCompletedOnboarding}
            onClose={() => {
              setAppState((prev) => ({ ...prev, hasCompletedOnboarding: true }));
              setShowOnboarding(false);
            }}
            onComplete={handleCompleteOnboarding}
            onImportJsonFile={handleImportJsonFile}
          />
        )}

        {showManager && (
          <ResumeManagerModal
            uiLang={appState.uiLang}
            resumes={appState.resumes}
            activeResumeId={activeResume.id}
            onClose={() => setShowManager(false)}
            onSelectResume={(id) =>
              setAppState((prev) => ({ ...prev, activeResumeId: id }))
            }
            onCreateViaWizard={() => setShowOnboarding(true)}
            onDuplicateResume={(id) => {
              const target = appState.resumes.find((r) => r.id === id);
              if (!target) return;
              const copy = duplicateResume(target);
              setAppState((prev) => ({
                ...prev,
                activeResumeId: copy.id,
                resumes: [copy, ...prev.resumes],
              }));
            }}
            onRenameResume={(id, newTitle) =>
              setAppState((prev) => ({
                ...prev,
                resumes: prev.resumes.map((r) =>
                  r.id === id ? { ...r, title: newTitle, updatedAt: Date.now() } : r,
                ),
              }))
            }
            onDeleteResume={(id) =>
              setAppState((prev) => {
                const next = prev.resumes.filter((r) => r.id !== id);
                if (next.length === 0) return prev;
                const nextActive =
                  prev.activeResumeId === id ? next[0].id : prev.activeResumeId;
                return { ...prev, resumes: next, activeResumeId: nextActive };
              })
            }
            onExportJson={(r) => {
              exportResumeJson(r);
              showToast(t.toastExportedJson);
            }}
            onImportJsonFile={handleImportJsonFile}
          />
        )}

        {showAiSettings && (
          <AiSettingsModal
            uiLang={appState.uiLang}
            config={aiConfig}
            onSave={(next) => {
              setAiConfig(next);
              saveAiConfig(next);
              setShowAiSettings(false);
              showToast(t.toastAiSaved);
            }}
            onClear={(reset) => {
              setAiConfig(reset);
              showToast(t.toastAiCleared);
            }}
            onClose={() => setShowAiSettings(false)}
          />
        )}

        {showGuide && (
          <BeginnerGuideModal
            uiLang={appState.uiLang}
            onClose={() => setShowGuide(false)}
            onOpenAiSettings={() => setShowAiSettings(true)}
            onOpenWizard={() => setShowOnboarding(true)}
          />
        )}

        {showPreExport && (
          <PreExportChecklistModal
            uiLang={appState.uiLang}
            resume={activeResume}
            fillPercent={liveFillPercent}
            issues={liveIssues}
            onCancel={() => setShowPreExport(false)}
            onConfirmExport={(skipRest) => {
              if (skipRest) setSkipPreExport(true);
              setShowPreExport(false);
              void runPdfExport();
            }}
          />
        )}

        <WritingHelperDrawer
          uiLang={appState.uiLang}
          resumeLang={activeResume.resumeLang}
          roleTrack={activeResume.roleTrack}
          aiConfig={aiConfig}
          target={helperTarget}
          onClose={() => setHelperTarget(null)}
          onOpenAiSettings={() => setShowAiSettings(true)}
          onReplaceText={handleReplaceText}
          onInsertNewBullet={handleInsertNewBullet}
        />

        {/* Toast */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-medium shadow-lg max-w-sm">
            {toast}
          </div>
        )}
      </div>

      {/* Print-Only Unscaled A4 Sheet */}
      <div className="print-only-root">
        <ResumeDocument resume={activeResume} />
      </div>
    </>
  );
}
export default App;
