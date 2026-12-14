import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  HelpCircle,
  KeyRound,
  Loader2,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { UI_TEXT } from '../i18n/translations';
import type { AiConfig, AiProviderPreset } from '../types/ai';
import type { UILang } from '../types/resume';
import { AI_PROVIDER_PRESETS, clearAiConfig, testAiConnection } from '../utils/aiClient';

interface AiSettingsModalProps {
  uiLang: UILang;
  config: AiConfig;
  onSave: (next: AiConfig) => void;
  onClear: (next: AiConfig) => void;
  onClose: () => void;
}

export function AiSettingsModal({
  uiLang,
  config,
  onSave,
  onClear,
  onClose,
}: AiSettingsModalProps) {
  const t = UI_TEXT[uiLang];
  const [draft, setDraft] = useState<AiConfig>(config);
  const [showKey, setShowKey] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(
    () => config.providerPreset === 'custom' || config.providerPreset === 'ollama',
  );
  const [showFaq, setShowFaq] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<
    { ok: true; latencyMs: number } | { ok: false; error: string } | null
  >(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const currentPresetMeta =
    AI_PROVIDER_PRESETS.find((p) => p.id === draft.providerPreset) || AI_PROVIDER_PRESETS[0];

  const handleSelectPreset = (presetId: AiProviderPreset) => {
    const preset = AI_PROVIDER_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setTestResult(null);
    if (presetId === 'custom' || presetId === 'ollama') {
      setShowAdvanced(true);
    }
    setDraft((prev) => ({
      ...prev,
      providerPreset: presetId,
      baseUrl: preset.baseUrl || prev.baseUrl,
      model: preset.defaultModel || prev.model,
    }));
  };

  const handleTest = async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setTesting(true);
    setTestResult(null);
    const res = await testAiConnection(draft, uiLang, controller.signal);
    if (!controller.signal.aborted) {
      setTestResult(res);
      setTesting(false);
    }
  };

  return (
    <div className="no-print fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-3 bg-indigo-50/70 shrink-0">
          <div>
            <h2 className="font-bold text-slate-900 text-base sm:text-lg flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-indigo-600" />
              {t.aiModalTitle}
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">{t.aiModalSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 space-y-4 overflow-y-auto flex-1">
          {/* Privacy Notice */}
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-900">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>{t.aiPrivacyNotice}</span>
          </div>

          <div className="text-xs font-bold text-indigo-900 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            {t.aiTutorialTitle}
          </div>

          {/* Step 1: Choose Provider + Beginner Tutorial Card */}
          <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3">
            <div className="text-xs font-bold text-slate-800">{t.aiStep1Label}</div>

            <div className="flex flex-wrap gap-1.5">
              {AI_PROVIDER_PRESETS.map((preset) => {
                const active = draft.providerPreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                      active
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {/* Step-by-step Provider Walkthrough */}
            <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-200/80 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-indigo-900 bg-white/90 border border-indigo-200 px-2 py-0.5 rounded-full">
                  {currentPresetMeta.costTip[uiLang]}
                </span>
                {currentPresetMeta.docsUrl && (
                  <a
                    href={currentPresetMeta.docsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-semibold transition"
                  >
                    {t.aiGetKeyLink}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              <ol className="list-decimal pl-4 space-y-1 text-xs text-slate-700">
                {currentPresetMeta.steps[uiLang].map((stepText, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {stepText}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Step 2: Paste API Key */}
          <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold text-slate-800">
                {t.aiStep2Label}{' '}
                {!currentPresetMeta.requiresKey && (
                  <span className="font-normal text-slate-500">{t.aiApiKeyOptional}</span>
                )}
              </label>
            </div>

            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={draft.apiKey}
                onChange={(e) => {
                  setTestResult(null);
                  setDraft({ ...draft, apiKey: e.target.value });
                }}
                placeholder={
                  currentPresetMeta.requiresKey
                    ? 'sk-xxxxxxxxxxxxxxxxxxxxxxxx'
                    : 'Ollama 本地运行通常无需填写'
                }
                autoComplete="off"
                className="w-full pl-3 pr-10 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
              />
              <button
                type="button"
                onClick={() => setShowKey((v) => !v)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                tabIndex={-1}
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* Collapsible Advanced Settings (Base URL & Model) */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowAdvanced((v) => !v)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-indigo-700 cursor-pointer"
              >
                {showAdvanced ? (
                  <ChevronDown className="w-3.5 h-3.5" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5" />
                )}
                {t.aiAdvancedToggle}
              </button>

              {showAdvanced && (
                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      {t.aiBaseUrlLabel}
                    </label>
                    <input
                      type="text"
                      value={draft.baseUrl}
                      onChange={(e) => {
                        setTestResult(null);
                        setDraft({ ...draft, baseUrl: e.target.value });
                      }}
                      placeholder="https://api.deepseek.com/v1"
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      {t.aiModelLabel}
                    </label>
                    <input
                      type="text"
                      value={draft.model}
                      onChange={(e) => {
                        setTestResult(null);
                        setDraft({ ...draft, model: e.target.value });
                      }}
                      placeholder="deepseek-chat"
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Step 3 Hint & Test Result */}
          <div className="text-xs font-semibold text-slate-700 px-1">{t.aiStep3Label}</div>

          {testResult && (
            <div
              className={`p-3 rounded-xl text-xs flex items-start gap-2 border ${
                testResult.ok
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-rose-50 border-rose-200 text-rose-800'
              }`}
            >
              {testResult.ok ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    {t.aiTestSuccess}: <strong>{testResult.latencyMs} ms</strong>
                  </span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{testResult.error}</span>
                </>
              )}
            </div>
          )}

          {/* Collapsible FAQ */}
          <div className="border-t border-slate-100 pt-2">
            <button
              type="button"
              onClick={() => setShowFaq((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              {t.aiFaqTitle}
            </button>
            {showFaq && (
              <div className="mt-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1.5 leading-relaxed">
                <div>{t.aiFaq401}</div>
                <div>{t.aiFaq429}</div>
                <div>{t.aiFaqNet}</div>
              </div>
            )}
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={testing}
              onClick={handleTest}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 disabled:opacity-50 text-xs font-semibold text-slate-700 transition cursor-pointer"
            >
              {testing && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {testing ? t.aiTestingBtn : t.aiTestBtn}
            </button>

            <button
              type="button"
              onClick={() => {
                const reset = clearAiConfig();
                setDraft(reset);
                setTestResult(null);
                onClear(reset);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50 transition cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {t.aiClearBtn}
            </button>
          </div>

          <button
            type="button"
            onClick={() => onSave(draft)}
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition cursor-pointer"
          >
            {t.aiSaveBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
