import type { ResumeData, SectionKey } from '../../types/resume';
import { ContactItem, formatDateRange, FormattedText, hasSectionContent, ResumePhoto } from './ResumeDocument';

export function TechTemplate({ resume }: { resume: ResumeData }) {
  const { basics } = resume;
  const contactItems = [basics.phone, basics.email, basics.location, basics.link]
    .map((x) => x.trim())
    .filter(Boolean);

  const renderSection = (key: SectionKey) => {
    if (!resume.visibleSections[key] || !hasSectionContent(resume, key)) return null;
    const title = resume.sectionTitles[key];

    return (
      <section key={key} style={{ marginTop: 'var(--r-section-gap)' }}>
        <div className="flex items-center gap-2 mb-1.5">
          <span className="w-1 h-3.5 bg-indigo-600 rounded-xs inline-block shrink-0" />
          <h2
            className="font-bold uppercase tracking-wider text-indigo-950"
            style={{ fontSize: 'var(--r-heading-size)' }}
          >
            {title}
          </h2>
          <div className="flex-1 h-px bg-slate-200" />
        </div>

        {key === 'education' && (
          <div className="flex flex-col" style={{ gap: 'var(--r-item-gap)' }}>
            {resume.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline gap-2">
                  <div>
                    <span className="font-semibold text-slate-900">{edu.school}</span>
                    {(edu.major || edu.degree) && (
                      <span className="text-slate-700">
                        {' — '}
                        {[edu.major, edu.degree].filter(Boolean).join(' · ')}
                      </span>
                    )}
                  </div>
                  <span className="text-slate-500 font-mono shrink-0" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(edu.startDate, edu.endDate)}
                  </span>
                </div>
                {edu.gpaOrRank && (
                  <div className="text-indigo-800 font-medium" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {edu.gpaOrRank}
                  </div>
                )}
                {edu.highlights && <div className="text-slate-700 mt-0.5">{edu.highlights}</div>}
              </div>
            ))}
          </div>
        )}

        {key === 'internship' && (
          <div className="flex flex-col" style={{ gap: 'var(--r-item-gap)' }}>
            {resume.internship.map((item) => (
              <div key={item.id}>
                <div className="flex justify-between items-baseline gap-2">
                  <div>
                    <span className="font-semibold text-slate-900">{item.role || item.company}</span>
                    {item.role && item.company && <span className="text-slate-700"> @ {item.company}</span>}
                    {item.location && (
                      <span className="text-slate-500" style={{ fontSize: 'var(--r-meta-size)' }}>
                        {' · '}
                        {item.location}
                      </span>
                    )}
                  </div>
                  <span className="text-slate-500 font-mono shrink-0" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(item.startDate, item.endDate)}
                  </span>
                </div>
                {item.contextLine?.trim() && (
                  <div className="text-slate-600 mt-0.5 italic" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {item.contextLine}
                  </div>
                )}
                <TechBullets bullets={item.bullets} />
              </div>
            ))}
          </div>
        )}

        {key === 'projects' && (
          <div className="flex flex-col" style={{ gap: 'var(--r-item-gap)' }}>
            {resume.projects.map((item) => (
              <div key={item.id}>
                <div className="flex justify-between items-baseline gap-2">
                  <div>
                    <span className="font-semibold text-slate-900">{item.name}</span>
                    {item.role && <span className="text-slate-700"> · {item.role}</span>}
                  </div>
                  <span className="text-slate-500 font-mono shrink-0" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(item.startDate, item.endDate)}
                  </span>
                </div>
                {item.techOrContext && (
                  <div className="text-indigo-700 font-medium" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {item.techOrContext}
                  </div>
                )}
                {item.contextLine?.trim() && (
                  <div className="text-slate-600 mt-0.5 italic" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {item.contextLine}
                  </div>
                )}
                <TechBullets bullets={item.bullets} />
              </div>
            ))}
          </div>
        )}

        {key === 'campus' && (
          <div className="flex flex-col" style={{ gap: 'var(--r-item-gap)' }}>
            {resume.campus.map((item) => (
              <div key={item.id}>
                <div className="flex justify-between items-baseline gap-2">
                  <div>
                    <span className="font-semibold text-slate-900">{item.organization}</span>
                    {item.role && <span className="text-slate-700"> · {item.role}</span>}
                  </div>
                  <span className="text-slate-500 font-mono shrink-0" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(item.startDate, item.endDate)}
                  </span>
                </div>
                <TechBullets bullets={item.bullets} />
              </div>
            ))}
          </div>
        )}

        {key === 'skills' && (
          <div className="flex flex-col gap-1">
            {resume.skills
              .filter((s) => s.category.trim() || s.items.trim())
              .map((skill) => (
                <div key={skill.id} className="text-slate-800">
                  {skill.category && (
                    <span className="font-semibold text-slate-900 bg-slate-100 px-1.5 py-0.5 rounded mr-1.5" style={{ fontSize: 'var(--r-meta-size)' }}>
                      {skill.category}
                    </span>
                  )}
                  <span>{skill.items}</span>
                </div>
              ))}
          </div>
        )}

        {key === 'summary' && (
          <p className="text-slate-800 whitespace-pre-line">
            <FormattedText text={resume.summary} />
          </p>
        )}
      </section>
    );
  };

  return (
    <div>
      {/* Left-aligned Crisp Tech Header */}
      <header className="border-b-2 border-indigo-600 pb-2.5 flex items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap justify-between items-baseline gap-2">
            <h1 className="font-bold text-slate-950" style={{ fontSize: 'var(--r-name-size)' }}>
              {basics.fullName || (resume.resumeLang === 'zh' ? '你的姓名' : 'Your Name')}
            </h1>
            {basics.targetRole && (
              <span className="font-semibold text-indigo-700" style={{ fontSize: 'var(--r-heading-size)' }}>
                {basics.targetRole}
              </span>
            )}
          </div>
          {(basics.schoolBrief || contactItems.length > 0) && (
            <div className="text-slate-600 mt-1 flex flex-wrap gap-x-3 gap-y-0.5" style={{ fontSize: 'var(--r-meta-size)' }}>
              {basics.schoolBrief && <span className="font-medium text-slate-800">{basics.schoolBrief}</span>}
              {contactItems.map((item, idx) => (
                <span key={idx}>
                  <ContactItem value={item} />
                </span>
              ))}
            </div>
          )}
        </div>
        <ResumePhoto basics={basics} />
      </header>

      {resume.sectionOrder.map(renderSection)}
    </div>
  );
}

function TechBullets({ bullets }: { bullets: string[] }) {
  const clean = bullets.map((b) => b.trim()).filter(Boolean);
  if (clean.length === 0) return null;
  return (
    <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-slate-800 marker:text-indigo-600">
      {clean.map((b, i) => (
        <li key={i}>
          <FormattedText text={b} />
        </li>
      ))}
    </ul>
  );
}
