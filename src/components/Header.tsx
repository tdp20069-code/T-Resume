import { useRef } from 'react';
import {
  CheckCircle2,
  Download,
  FileDown,
  FileUp,
  FolderOpen,
  HelpCircle,
  KeyRound,
  Languages,
  Sparkles,
} from 'lucide-react';
import { UI_TEXT } from '../i18n/translations';
import type { ResumeData, ResumeLang, UILang } from '../types/resume';

interface HeaderProps {
  uiLang: UILang;
  activeResume: ResumeData;
  aiConfigured: boolean;
  onToggleUiLang: () => void;
  onChangeResumeLang: (lang: ResumeLang) => void;
  onOpenManager: () => void;
  onOpenWizard: () => void;
  onOpenAiSettings: () => void;
  onOpenGuide: () => void;
  onExportJson: () => void;
  onImportJsonFile: (file: File) => void;
  onExportPdf: () => void;
}

export function Header({
  uiLang,
  activeResume,
  aiConfigured,
  onToggleUiLang,
  onChangeResumeLang,
  onOpenManager,
  onOpenWizard,
  onOpenAiSettings,
  onOpenGuide,
  onExportJson,
  onImportJsonFile,
  onExportPdf,
}: HeaderProps) {
  const t = UI_TEXT[uiLang];
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 px-3 sm:px-5 py-2.5">
      <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-2.5">
        {/* Left: Brand & Active Resume */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center text-sm shadow-xs">
              T
            </div>
            <div className="leading-tight">
              <div className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-1.5">
                {t.appName}
                <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-normal text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3" />
                  {t.localSavedTip}
                </span>
              </div>
              <div className="text-[11px] text-slate-500 hidden sm:block">{t.appSubtitle}</div>
            </div>
          </div>

          <div className="h-5 w-px bg-slate-200 hidden sm:block" />

          <button
            type="button"
            onClick={onOpenManager}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs sm:text-sm font-medium text-slate-700 max-w-[180px] sm:max-w-[230px] truncate transition cursor-pointer"
            title={t.manageResumes}
          >
            <FolderOpen className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            <span className="truncate">{activeResume.title}</span>
          </button>

          <button
            type="button"
            onClick={onOpenWizard}
            className="hidden lg:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {t.wizardRestartBtn}
          </button>
        </div>

        {/* Right: Language Controls, JSON Transfer, Export PDF */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Resume Content Language Switch */}
          <div
            className="hidden sm:inline-flex items-center bg-slate-100 rounded-lg p-0.5 border border-slate-200"
            title={t.resumeLangLabel}
          >
            <span className="text-[11px] text-slate-500 px-1.5">{t.resumeLangLabel}:</span>
            <button
              type="button"
              onClick={() => onChangeResumeLang('zh')}
              className={`px-2 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                activeResume.resumeLang === 'zh'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              中文
            </button>
            <button
              type="button"
              onClick={() => onChangeResumeLang('en')}
              className={`px-2 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                activeResume.resumeLang === 'en'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
          </div>

          {/* UI Language Toggle */}
          <button
            type="button"
            onClick={onToggleUiLang}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 transition cursor-pointer"
            title="Switch UI Language / 切换界面语言"
          >
            <Languages className="w-3.5 h-3.5 text-slate-500" />
            {t.uiLangToggle}
          </button>

          {/* Beginner Quick-Start Guide */}
          <button
            type="button"
            onClick={onOpenGuide}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 transition cursor-pointer"
            title={t.guideModalTitle}
          >
            <HelpCircle className="w-3.5 h-3.5 text-indigo-600" />
            <span className="hidden sm:inline">{t.helpGuideBtn}</span>
          </button>

          {/* BYOK AI Settings */}
          <button
            type="button"
            onClick={onOpenAiSettings}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition cursor-pointer ${
              aiConfigured
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                : 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
            }`}
            title={t.aiModalTitle}
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>{t.aiSettingsBtn}</span>
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                aiConfigured ? 'bg-emerald-500' : 'bg-indigo-400'
              }`}
            />
          </button>

          {/* Import / Export JSON */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onImportJsonFile(file);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 transition cursor-pointer"
            title={t.importJson}
          >
            <FileUp className="w-3.5 h-3.5 text-slate-500" />
            {t.importJson}
          </button>

          <button
            type="button"
            onClick={onExportJson}
            className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 transition cursor-pointer"
            title={t.exportJson}
          >
            <FileDown className="w-3.5 h-3.5 text-slate-500" />
            {t.exportJson}
          </button>

          {/* Primary Export PDF */}
          <button
            type="button"
            onClick={onExportPdf}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition cursor-pointer"
          >
            <Download className="w-4 h-4" />
            {t.exportPdf}
          </button>
        </div>
      </div>
    </header>
  );
}
