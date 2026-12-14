import { useRef, useState } from 'react';
import { Copy, FileDown, FileUp, Pencil, Plus, Trash2, X, Check } from 'lucide-react';
import { UI_TEXT } from '../i18n/translations';
import type { ResumeData, UILang } from '../types/resume';

interface ResumeManagerModalProps {
  uiLang: UILang;
  resumes: ResumeData[];
  activeResumeId: string;
  onClose: () => void;
  onSelectResume: (id: string) => void;
  onCreateViaWizard: () => void;
  onDuplicateResume: (id: string) => void;
  onRenameResume: (id: string, newTitle: string) => void;
  onDeleteResume: (id: string) => void;
  onExportJson: (resume: ResumeData) => void;
  onImportJsonFile: (file: File) => void;
}

export function ResumeManagerModal({
  uiLang,
  resumes,
  activeResumeId,
  onClose,
  onSelectResume,
  onCreateViaWizard,
  onDuplicateResume,
  onRenameResume,
  onDeleteResume,
  onExportJson,
  onImportJsonFile,
}: ResumeManagerModalProps) {
  const t = UI_TEXT[uiLang];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('');

  const startRename = (r: ResumeData) => {
    setEditingId(r.id);
    setDraftTitle(r.title);
  };

  const commitRename = (id: string) => {
    if (draftTitle.trim()) {
      onRenameResume(id, draftTitle.trim());
    }
    setEditingId(null);
  };

  return (
    <div className="no-print fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[85vh]">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900 text-base sm:text-lg">{t.mgrTitle}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{t.mgrSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onCreateViaWizard();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {t.mgrNewWizard}
          </button>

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
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-medium text-slate-700 transition cursor-pointer"
          >
            <FileUp className="w-4 h-4 text-slate-500" />
            {t.importJson}
          </button>
        </div>

        <div className="p-4 overflow-y-auto space-y-2.5 flex-1">
          {resumes.map((r) => {
            const isActive = r.id === activeResumeId;
            const isEditing = editingId === r.id;
            return (
              <div
                key={r.id}
                className={`p-3.5 rounded-xl border transition flex flex-wrap items-center justify-between gap-3 ${
                  isActive
                    ? 'border-indigo-600 bg-indigo-50/50'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="min-w-0 flex-1">
                  {isEditing ? (
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={draftTitle}
                        onChange={(e) => setDraftTitle(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') commitRename(r.id);
                          if (e.key === 'Escape') setEditingId(null);
                        }}
                        autoFocus
                        className="px-2 py-1 text-sm border border-indigo-400 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full max-w-xs"
                      />
                      <button
                        type="button"
                        onClick={() => commitRename(r.id)}
                        className="p-1 text-emerald-700 hover:bg-emerald-50 rounded cursor-pointer"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-sm text-slate-900 truncate">{r.title}</span>
                      <span className="text-[11px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                        {r.resumeLang === 'zh' ? '中文' : 'EN'} · {r.templateId}
                      </span>
                      {isActive && (
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-indigo-600 text-white">
                          {t.mgrActive}
                        </span>
                      )}
                    </div>
                  )}
                  <div className="text-xs text-slate-500 mt-1">
                    {r.basics.fullName || (r.resumeLang === 'zh' ? '未填姓名' : 'Unnamed')} ·{' '}
                    {new Date(r.updatedAt).toLocaleString()}
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  {!isActive && (
                    <button
                      type="button"
                      onClick={() => {
                        onSelectResume(r.id);
                        onClose();
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium transition cursor-pointer mr-1"
                    >
                      {t.mgrUseThis}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => startRename(r)}
                    className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition cursor-pointer"
                    title={t.mgrRename}
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDuplicateResume(r.id)}
                    className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition cursor-pointer"
                    title={t.mgrDuplicate}
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onExportJson(r)}
                    className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition cursor-pointer"
                    title={t.exportJson}
                  >
                    <FileDown className="w-4 h-4" />
                  </button>
                  {resumes.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(t.mgrConfirmDelete)) {
                          onDeleteResume(r.id);
                        }
                      }}
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                      title={t.mgrDelete}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
