import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  KeyRound,
  Languages,
  Loader2,
  Minimize2,
  PlusCircle,
  RefreshCw,
  Replace,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import { ACTION_VERBS, ROLE_EXAMPLE_BULLETS, TRACK_ACTION_VERBS } from '../data/writingHelper';
import { QUANTIFY_DIMENSIONS } from '../data/resumeAnatomyTips';
import { ROLE_TRACK_LABELS, UI_TEXT } from '../i18n/translations';
import type { AiActionResult, AiActionType, AiConfig } from '../types/ai';
import type { ResumeLang, RoleTrack, UILang, WritingHelperTarget } from '../types/resume';
import { formatAiError, isAiConfigured, runAiResumeAction } from '../utils/aiClient';

interface WritingHelperDrawerProps {
  uiLang: UILang;
  resumeLang: ResumeLang;
  roleTrack: RoleTrack;
  aiConfig: AiConfig;
  target: WritingHelperTarget | null;
  onClose: () => void;
  onOpenAiSettings: () => void;
  onReplaceText: (text: string, target: WritingHelperTarget) => void;
  onInsertNewBullet: (text: string, target: WritingHelperTarget) => void;
}

export function WritingHelperDrawer({
  uiLang,
  resumeLang,
  roleTrack,
  aiConfig,
  target,
  onClose,
  onOpenAiSettings,
  onReplaceText,
  onInsertNewBullet,
}: WritingHelperDrawerProps) {
  const t = UI_TEXT[uiLang];
  const [tab, setTab] = useState<'ai' | 'star' | 'verbs' | 'examples'>('ai');

  // AI tab state
  const [draftText, setDraftText] = useState('');
  const [lastAction, setLastAction] = useState<AiActionType>('star_rewrite');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<AiActionResult | null>(null);
  const [editedSuggestion, setEditedSuggestion] = useState('');
  const abortRef = useRef<AbortController | null>(null);

  // STAR offline builder state
  const [topicTag, setTopicTag] = useState('');
  const [action, setAction] = useState('');
  const [method, setMethod] = useState('');
  const [result, setResult] = useState('');
  const [showQuantifyGuide, setShowQuantifyGuide] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!target) {
      abortRef.current?.abort();
      setAiLoading(false);
      return;
    }
    setTab(target.initialTab || 'ai');
    setDraftText(target.initialText ?? '');
    setAiResult(null);
    setEditedSuggestion('');
    setAiError(null);
  }, [target]);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const generatedSentence = useMemo(() => {
    const tag = topicTag.trim();
    const a = action.trim();
    const m = method.trim();
    const r = result.trim();
    if (!a && !m && !r) return '';
    const prefix = tag ? `【${tag.replace(/[【】]/g, '')}】` : '';
    if (resumeLang === 'zh') {
      const firstPart = [a, m].filter(Boolean).join('');
      const body = firstPart && r ? `${firstPart}，${r}。` : `${firstPart || r}。`;
      return `${prefix}${body}`;
    }
    const firstPart = [a, m].filter(Boolean).join(' ');
    const body = firstPart && r ? `${firstPart}, ${r}.` : `${firstPart || r}.`;
    return `${prefix}${prefix ? ' ' : ''}${body}`;
  }, [topicTag, action, method, result, resumeLang]);

  if (!target) return null;

  const aiReady = isAiConfigured(aiConfig);
  const isSummary = target.section === 'summary';
  const canReplaceOriginal = isSummary || typeof target.bulletIndex === 'number';

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      // Ignore clipboard permissions
    }
  };

  const handleRunAi = async (actionType: AiActionType) => {
    const cleanInput = draftText.trim();
    if (!cleanInput) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLastAction(actionType);
    setAiLoading(true);
    setAiError(null);
    setAiResult(null);

    try {
      const res = await runAiResumeAction({
        config: aiConfig,
        action: actionType,
        inputText: cleanInput,
        roleTrack,
        resumeLang,
        section: target.section,
        uiLang,
        externalSignal: controller.signal,
      });
      if (!controller.signal.aborted) {
        setAiResult(res);
        setEditedSuggestion(res.suggestion);
      }
    } catch (err) {
      if (!controller.signal.aborted) {
        setAiError(formatAiError(err, uiLang));
      }
    } finally {
      if (!controller.signal.aborted) {
        setAiLoading(false);
      }
    }
  };

  const handleCancelAi = () => {
    abortRef.current?.abort();
    setAiLoading(false);
  };

  const handleInsertOffline = (text: string) => {
    if (!text.trim()) return;
    if (canReplaceOriginal && !target.initialText?.trim()) {
      onReplaceText(text.trim(), target);
    } else if (isSummary) {
      onReplaceText(text.trim(), target);
    } else {
      onInsertNewBullet(text.trim(), target);
    }
  };

  const trackVerbGroup = TRACK_ACTION_VERBS[resumeLang][roleTrack];
  const verbGroups = trackVerbGroup ? [trackVerbGroup, ...ACTION_VERBS[resumeLang]] : ACTION_VERBS[resumeLang];
  const examples = ROLE_EXAMPLE_BULLETS[resumeLang][roleTrack];
  const trackLabel = ROLE_TRACK_LABELS[uiLang][roleTrack].label;

  return (
    <div className="no-print fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-xl h-full shadow-2xl border-l border-slate-200 flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-3 bg-indigo-50/60">
          <div>
            <div className="flex items-center gap-2 font-bold text-slate-900 text-base">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              {t.helperTitle}
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                {trackLabel}
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-0.5">{t.helperSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 4 Tabs */}
        <div className="grid grid-cols-4 border-b border-slate-200 text-[11px] sm:text-xs font-medium bg-slate-50">
          {[
            { key: 'ai' as const, label: t.tabAi },
            { key: 'star' as const, label: t.tabStar },
            { key: 'verbs' as const, label: t.tabVerbs },
            { key: 'examples' as const, label: t.tabExamples },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`py-2.5 px-1 border-b-2 transition cursor-pointer truncate ${
                tab === item.key
                  ? 'border-indigo-600 text-indigo-700 bg-white font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {tab === 'ai' && (
            <div className="space-y-4">
              {!aiReady && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-2.5">
                  <div className="flex items-center gap-2 font-bold text-sm text-amber-900">
                    <KeyRound className="w-4 h-4 text-amber-700" />
                    {t.aiUnconfiguredTitle}
                  </div>
                  <p className="text-xs text-amber-800 leading-relaxed">{t.aiUnconfiguredDesc}</p>
                  <button
                    type="button"
                    onClick={onOpenAiSettings}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition cursor-pointer"
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    {t.aiOpenSettingsBtn}
                  </button>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-700">{t.aiDraftLabel}</label>
                  <button
                    type="button"
                    onClick={onOpenAiSettings}
                    className="text-[11px] font-medium text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <KeyRound className="w-3 h-3" />
                    {aiReady ? aiConfig.model : t.aiSettingsBtn}
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={draftText}
                  onChange={(e) => setDraftText(e.target.value)}
                  placeholder={t.aiDraftPh}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* 4 AI Action Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={!aiReady || aiLoading || !draftText.trim()}
                  onClick={() => handleRunAi('star_rewrite')}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-45 text-white text-xs font-semibold transition cursor-pointer"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  {t.aiActionStar}
                </button>
                <button
                  type="button"
                  disabled={!aiReady || aiLoading || !draftText.trim()}
                  onClick={() => handleRunAi('condense')}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 disabled:opacity-45 text-indigo-800 text-xs font-semibold transition cursor-pointer"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                  {t.aiActionCondense}
                </button>
                <button
                  type="button"
                  disabled={!aiReady || aiLoading || !draftText.trim()}
                  onClick={() => handleRunAi('translate')}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-45 text-slate-800 text-xs font-semibold transition cursor-pointer"
                >
                  <Languages className="w-3.5 h-3.5 text-indigo-600" />
                  {t.aiActionTranslate}
                </button>
                <button
                  type="button"
                  disabled={!aiReady || aiLoading || !draftText.trim()}
                  onClick={() => handleRunAi('polish_weak')}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-45 text-slate-800 text-xs font-semibold transition cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                  {t.aiActionPolish}
                </button>
              </div>

              {/* Loading */}
              {aiLoading && (
                <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-between gap-2 text-xs text-indigo-900">
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
                    <span>{t.aiGenerating}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCancelAi}
                    className="px-2.5 py-1 rounded-md bg-white border border-indigo-200 hover:bg-indigo-100 text-xs font-semibold text-indigo-700 cursor-pointer"
                  >
                    {t.aiCancelBtn}
                  </button>
                </div>
              )}

              {/* Error */}
              {aiError && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>{aiError}</span>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenAiSettings}
                    className="text-xs font-semibold text-rose-700 underline cursor-pointer"
                  >
                    {t.aiOpenSettingsBtn}
                  </button>
                </div>
              )}

              {/* Compare & Adopt Card */}
              {aiResult && (
                <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-3">
                  {target.initialText?.trim() && (
                    <div>
                      <div className="text-[11px] font-semibold text-slate-500 mb-1">
                        {t.aiResultOriginal}
                      </div>
                      <p className="text-xs text-slate-600 bg-white/80 border border-slate-200 rounded-lg p-2.5 line-through decoration-slate-300">
                        {target.initialText}
                      </p>
                    </div>
                  )}

                  {aiResult.note && (
                    <div className="text-xs text-indigo-900 bg-indigo-50 border border-indigo-100 rounded-lg px-2.5 py-1.5">
                      {aiResult.note}
                    </div>
                  )}

                  <div>
                    <div className="text-[11px] font-semibold text-emerald-800 mb-1">
                      {t.aiResultSuggested}
                    </div>
                    <textarea
                      rows={3}
                      value={editedSuggestion}
                      onChange={(e) => setEditedSuggestion(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-emerald-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {canReplaceOriginal && (
                      <button
                        type="button"
                        disabled={!editedSuggestion.trim()}
                        onClick={() => onReplaceText(editedSuggestion.trim(), target)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-semibold transition cursor-pointer"
                      >
                        <Replace className="w-3.5 h-3.5" />
                        {t.aiAdoptReplaceBtn}
                      </button>
                    )}

                    {!isSummary && (
                      <button
                        type="button"
                        disabled={!editedSuggestion.trim()}
                        onClick={() => onInsertNewBullet(editedSuggestion.trim(), target)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-xs font-semibold transition cursor-pointer"
                      >
                        <PlusCircle className="w-3.5 h-3.5" />
                        {t.aiAdoptNewBtn}
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={aiLoading}
                      onClick={() => handleRunAi(lastAction)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      {t.aiRegenerateBtn}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopy(editedSuggestion, 'ai')}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition cursor-pointer"
                    >
                      {copiedKey === 'ai' ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      {t.copyText}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'star' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.starTopicLabel}
                </label>
                <input
                  type="text"
                  value={topicTag}
                  onChange={(e) => setTopicTag(e.target.value)}
                  placeholder={t.starTopicPh}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.starActionLabel}
                </label>
                <input
                  type="text"
                  value={action}
                  onChange={(e) => setAction(e.target.value)}
                  placeholder={t.starActionPh}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.starMethodLabel}
                </label>
                <textarea
                  rows={2}
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  placeholder={t.starMethodPh}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.starResultLabel}
                </label>
                <textarea
                  rows={2}
                  value={result}
                  onChange={(e) => setResult(e.target.value)}
                  placeholder={t.starResultPh}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <div className="mt-1.5">
                  <button
                    type="button"
                    onClick={() => setShowQuantifyGuide((v) => !v)}
                    className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer"
                  >
                    {showQuantifyGuide ? '▾ ' : '▸ '}
                    {t.quantifyGuideTitle}
                  </button>
                  {showQuantifyGuide && (
                    <div className="mt-1.5 p-2.5 rounded-lg bg-indigo-50/70 border border-indigo-100 space-y-1 text-[11px] text-slate-700">
                      {QUANTIFY_DIMENSIONS[resumeLang].map((dim) => (
                        <div key={dim.label}>
                          <span className="font-semibold text-indigo-950">{dim.label}：</span>
                          <span>{dim.examples}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                <div className="text-xs font-semibold text-slate-500">{t.starPreviewLabel}</div>
                <p className="text-sm text-slate-900 min-h-[2.5rem] leading-relaxed">
                  {generatedSentence || (
                    <span className="text-slate-400 italic">
                      {resumeLang === 'zh'
                        ? '填写上方三项后，这里会自动组合成一条规范的简历要点…'
                        : 'Fill in the 3 fields above to assemble a polished bullet point...'}
                    </span>
                  )}
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={!generatedSentence}
                    onClick={() => {
                      handleInsertOffline(generatedSentence);
                      setTopicTag('');
                      setAction('');
                      setMethod('');
                      setResult('');
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-xs font-semibold transition cursor-pointer"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    {t.insertToBullet}
                  </button>
                  <button
                    type="button"
                    disabled={!generatedSentence}
                    onClick={() => handleCopy(generatedSentence, 'star')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs font-medium text-slate-700 transition cursor-pointer"
                  >
                    {copiedKey === 'star' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {t.copyText}
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'verbs' && (
            <div className="space-y-4">
              {verbGroups.map((group, gIdx) => (
                <div key={group.category} className="space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-xs font-bold text-slate-700">{group.category}</h4>
                    {trackVerbGroup && gIdx === 0 && (
                      <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-700">
                        {t.majorVerbsBadge} · {trackLabel}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.verbs.map((verb) => (
                      <button
                        key={verb}
                        type="button"
                        onClick={() => {
                          setAction(verb);
                          setTab('star');
                        }}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-indigo-400 hover:bg-indigo-50 text-xs font-medium text-slate-800 transition cursor-pointer"
                      >
                        + {verb}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'examples' && (
            <div className="space-y-3">
              <div className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-lg px-3 py-1.5">
                {trackLabel}
              </div>
              {examples.map((ex, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2"
                >
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">{ex}</p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleInsertOffline(ex)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium transition cursor-pointer"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      {t.insertToBullet}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(ex, `ex_${idx}`)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition cursor-pointer"
                    >
                      {copiedKey === `ex_${idx}` ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      {t.copyText}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
