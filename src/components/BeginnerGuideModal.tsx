import { BookOpen, Download, KeyRound, ShieldCheck, Sparkles, X } from 'lucide-react';
import { UI_TEXT } from '../i18n/translations';
import type { UILang } from '../types/resume';

interface BeginnerGuideModalProps {
  uiLang: UILang;
  onClose: () => void;
  onOpenAiSettings: () => void;
  onOpenWizard: () => void;
}

export function BeginnerGuideModal({
  uiLang,
  onClose,
  onOpenAiSettings,
  onOpenWizard,
}: BeginnerGuideModalProps) {
  const t = UI_TEXT[uiLang];
  const isZh = uiLang === 'zh';

  const cards = isZh
    ? [
        {
          icon: ShieldCheck,
          color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
          title: '1. 无需注册，数据 100% 存在本地',
          desc: '所有简历和证件照只保存在当前设备的浏览器里，关闭页面不会丢。想在电脑和手机间同步，点右上角「导出备份」生成 .json 文件发送到另一台设备导入即可。',
        },
        {
          icon: Sparkles,
          color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
          title: '2. 不会写简历？3 个工具手把手带你填',
          desc: '① 点击「新手向导」可先生成一套专业范例改着写；② 每个模块右上角都有「💡 写作指南」；③ 经历条目右侧点「✨ 润色」，可按「动词 + 做法 + 量化结果」自动拼出亮点句。',
        },
        {
          icon: KeyRound,
          color: 'text-amber-600 bg-amber-50 border-amber-200',
          title: '3. 怎么使用 AI 帮我改文案？（完全自选）',
          desc: '本工具采用 BYOK 模式：你只需在「AI 设置」按教程去 DeepSeek / 通义千问 / Kimi 等官网免费或花 1–5 元申请一个密钥 (API Key) 贴进来即可调用；不配 Key 也完全不影响所有本地排版与导出功能。',
        },
        {
          icon: Download,
          color: 'text-sky-600 bg-sky-50 border-sky-200',
          title: '4. 导出 PDF 防踩坑（最重要）',
          desc: '投递千万别发 Word 或截图！点右上角「导出 PDF」后，在打印弹窗把目标打印机选为「另存为 PDF」、纸张选「A4」，如果用了双栏或彩色模板，记得勾选「背景图形」。',
        },
      ]
    : [
        {
          icon: ShieldCheck,
          color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
          title: '1. No Account Needed — 100% Local Privacy',
          desc: 'Resumes and portrait photos stay strictly in your browser storage. Use Export JSON / Import JSON anytime to move drafts between Windows and mobile.',
        },
        {
          icon: Sparkles,
          color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
          title: '2. Stuck on Writing? 3 Built-in Assistants',
          desc: 'Start from realistic major samples via the Wizard, expand the "Guide" tip on any section, or click "Polish" beside any bullet to use the offline STAR builder and verb bank.',
        },
        {
          icon: KeyRound,
          color: 'text-amber-600 bg-amber-50 border-amber-200',
          title: '3. How BYOK AI Rewriting Works (Optional)',
          desc: 'Paste your own API Key from DeepSeek, Qwen, Kimi, Gemini, OpenAI, or local Ollama in AI Settings (with step-by-step tutorial). Your Key never leaves your device or JSON exports.',
        },
        {
          icon: Download,
          color: 'text-sky-600 bg-sky-50 border-sky-200',
          title: '4. Exporting a Crisp ATS-Friendly PDF',
          desc: 'Click Export PDF, select "Save as PDF" with A4 paper size, and turn on "Background graphics" when using Modern Sidebar or Fresh Campus templates.',
        },
      ];

  return (
    <div className="no-print fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[88vh]">
        <div className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-3 bg-indigo-50/70 shrink-0">
          <div>
            <h2 className="font-bold text-slate-900 text-base sm:text-lg flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              {t.guideModalTitle}
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">{t.guideModalSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-3 overflow-y-auto flex-1">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex items-start gap-3"
              >
                <div className={`p-2 rounded-lg border shrink-0 ${card.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">{card.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{card.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAiSettings();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-xs font-semibold text-indigo-700 transition cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" />
              {t.guideOpenAiBtn}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenWizard();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {t.guideStartWizardBtn}
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition cursor-pointer"
          >
            {t.guideGotItBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
