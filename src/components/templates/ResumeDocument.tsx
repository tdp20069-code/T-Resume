import type { BasicsInfo, ResumeData, SectionKey } from '../../types/resume';
import { AcademicTemplate } from './AcademicTemplate';
import { BusinessTemplate } from './BusinessTemplate';
import { ClassicTemplate } from './ClassicTemplate';
import { CompactProTemplate } from './CompactProTemplate';
import { FreshTemplate } from './FreshTemplate';
import { SidebarTemplate } from './SidebarTemplate';
import { TechTemplate } from './TechTemplate';

export function ResumePhoto({ basics }: { basics: BasicsInfo }) {
  if (!basics.photo || basics.showPhoto === false) return null;

  const shape = basics.photoShape || 'rect';
  const isCircle = shape === 'circle';
  const shapeClass = isCircle
    ? 'rounded-full border border-slate-200'
    : shape === 'rounded'
      ? 'rounded-md border border-slate-200'
      : 'border border-slate-300';

  return (
    <div
      className={`shrink-0 overflow-hidden bg-white ${shapeClass}`}
      style={{
        width: 'var(--r-photo-w)',
        height: isCircle ? 'var(--r-photo-w)' : 'var(--r-photo-h)',
      }}
    >
      <img
        src={basics.photo}
        alt={basics.fullName || 'Portrait'}
        className="w-full h-full object-cover object-top block"
      />
    </div>
  );
}

interface ResumeDocumentProps {
  resume: ResumeData;
}

export function hasSectionContent(resume: ResumeData, key: SectionKey): boolean {
  switch (key) {
    case 'education':
      return resume.education.some(
        (e) => e.school.trim() || e.major.trim() || e.degree.trim() || e.highlights.trim(),
      );
    case 'internship':
      return resume.internship.some(
        (i) => i.company.trim() || i.role.trim() || i.bullets.some((b) => b.trim()),
      );
    case 'projects':
      return resume.projects.some(
        (p) => p.name.trim() || p.role.trim() || p.bullets.some((b) => b.trim()),
      );
    case 'campus':
      return resume.campus.some(
        (c) => c.organization.trim() || c.role.trim() || c.bullets.some((b) => b.trim()),
      );
    case 'skills':
      return resume.skills.some((s) => s.category.trim() || s.items.trim());
    case 'summary':
      return Boolean(resume.summary.trim());
  }
}

export function formatDateRange(start: string, end: string): string {
  const s = start.trim();
  const e = end.trim();
  if (s && e) return `${s} – ${e}`;
  return s || e;
}

/**
 * Safely renders **bold** spans and 【Topic Tag】 prefixes as semantic <strong> tags
 * without using dangerouslySetInnerHTML.
 */
export function FormattedText({ text }: { text: string }) {
  if (!text) return null;
  const tokens = text.split(/(\*\*[^*]+\*\*|【[^】]+】)/g);
  return (
    <>
      {tokens.map((token, idx) => {
        if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
          return (
            <strong key={idx} className="font-semibold text-slate-950">
              {token.slice(2, -2)}
            </strong>
          );
        }
        if (token.startsWith('【') && token.endsWith('】')) {
          return (
            <strong key={idx} className="font-semibold text-slate-950">
              {token}
            </strong>
          );
        }
        return <span key={idx}>{token}</span>;
      })}
    </>
  );
}

/**
 * Renders a contact entry; if it looks like a web URL or domain, wraps it in a real
 * clickable <a> link (so exported PDFs retain clickable hyperlinks).
 */
export function ContactItem({ value }: { value: string }) {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const looksLikeUrl =
    /^https?:\/\//i.test(trimmed) ||
    (!trimmed.includes('@') && !trimmed.includes(' ') && /^[a-z0-9.-]+\.[a-z]{2,}(\/\S*)?$/i.test(trimmed));

  if (!looksLikeUrl) {
    return <>{trimmed}</>;
  }

  const href = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  const displayLabel = trimmed.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="underline decoration-slate-300 underline-offset-2 hover:text-indigo-700"
    >
      {displayLabel}
    </a>
  );
}

export function ResumeDocument({ resume }: ResumeDocumentProps) {
  const densityClass = `density-${resume.density}`;
  const langClass = resume.resumeLang === 'en' ? 'lang-en' : 'lang-zh';
  const isFullBleed = resume.templateId === 'sidebar' || resume.templateId === 'fresh';

  const renderInner = () => {
    switch (resume.templateId) {
      case 'tech':
        return <TechTemplate resume={resume} />;
      case 'business':
        return <BusinessTemplate resume={resume} />;
      case 'academic':
        return <AcademicTemplate resume={resume} />;
      case 'sidebar':
        return <SidebarTemplate resume={resume} />;
      case 'fresh':
        return <FreshTemplate resume={resume} />;
      case 'compact_pro':
        return <CompactProTemplate resume={resume} />;
      default:
        return <ClassicTemplate resume={resume} />;
    }
  };

  return (
    <div className={`resume-sheet ${densityClass} ${langClass}`}>
      {isFullBleed ? renderInner() : <div className="resume-inner">{renderInner()}</div>}
    </div>
  );
}
