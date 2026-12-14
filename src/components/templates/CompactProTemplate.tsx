import type { ResumeData, SectionKey } from '../../types/resume';
import { ContactItem, formatDateRange, FormattedText, hasSectionContent, ResumePhoto } from './ResumeDocument';

export function CompactProTemplate({ resume }: { resume: ResumeData }) {
  const { basics } = resume;
  const contactItems = [basics.phone, basics.email, basics.location, basics.link]
    .map((x) => x.trim())
    .filter(Boolean);

  const renderSection = (key: SectionKey) => {
    if (!resume.visibleSections[key] || !hasSectionContent(resume, key)) return null;
    const title = resume.sectionTitles[key];

    return (
      <section key={key} style={{ marginTop: 'calc(var(--r-section-gap) * 0.78)' }}>
        <h2
          className="font-bold uppercase tracking-wider text-slate-950 border-b border-slate-900 pb-0.5 mb-1"
          style={{ fontSize: 'calc(var(--r-heading-size) * 0.94)' }}
        >
          {title}
        </h2>

        {key === 'education' && (
          <div className="flex flex-col" style={{ gap: 'calc(var(--r-item-gap) * 0.75)' }}>
            {resume.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline gap-2">
                  <div className="font-bold text-slate-950">
                    {edu.school}
                    {(edu.major || edu.degree) && (
                      <span className="font-normal text-slate-800">
                        {' | '}
                        {[edu.major, edu.degree].filter(Boolean).join(' · ')}
                      </span>
                    )}
                    {edu.gpaOrRank && (
                      <span className="font-normal text-slate-700" style={{ fontSize: 'var(--r-meta-size)' }}>
                        {' · '}
                        {edu.gpaOrRank}
                      </span>
                    )}
                  </div>
                  <div className="text-slate-800 font-semibold shrink-0" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(edu.startDate, edu.endDate)}
                  </div>
                </div>
                {edu.highlights && <div className="text-slate-800">{edu.highlights}</div>}
              </div>
            ))}
          </div>
        )}

        {key === 'internship' && (
          <div className="flex flex-col" style={{ gap: 'calc(var(--r-item-gap) * 0.75)' }}>
            {resume.internship.map((item) => (
              <div key={item.id}>
                <div className="flex justify-between items-baseline gap-2">
                  <div className="font-bold text-slate-950">
                    {item.company}
                    {item.role && <span className="font-semibold text-slate-800"> — {item.role}</span>}
                    {item.location && (
                      <span className="font-normal text-slate-600" style={{ fontSize: 'var(--r-meta-size)' }}>
                        {' '}
                        ({item.location})
                      </span>
                    )}
                  </div>
                  <div className="text-slate-800 font-semibold shrink-0" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(item.startDate, item.endDate)}
                  </div>
                </div>
                {item.contextLine?.trim() && (
                  <div className="text-slate-600 italic" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {item.contextLine}
                  </div>
                )}
                <CompactBullets bullets={item.bullets} />
              </div>
            ))}
          </div>
        )}

        {key === 'projects' && (
          <div className="flex flex-col" style={{ gap: 'calc(var(--r-item-gap) * 0.75)' }}>
            {resume.projects.map((item) => (
              <div key={item.id}>
                <div className="flex justify-between items-baseline gap-2">
                  <div className="font-bold text-slate-950">
                    {item.name}
                    {item.role && <span className="font-semibold text-slate-800"> · {item.role}</span>}
                    {item.techOrContext && (
                      <span className="font-normal text-slate-600" style={{ fontSize: 'var(--r-meta-size)' }}>
                        {' | '}
                        {item.techOrContext}
                      </span>
                    )}
                  </div>
                  <div className="text-slate-800 font-semibold shrink-0" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(item.startDate, item.endDate)}
                  </div>
                </div>
                {item.contextLine?.trim() && (
                  <div className="text-slate-600 italic" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {item.contextLine}
                  </div>
                )}
                <CompactBullets bullets={item.bullets} />
              </div>
            ))}
          </div>
        )}

        {key === 'campus' && (
          <div className="flex flex-col" style={{ gap: 'calc(var(--r-item-gap) * 0.75)' }}>
            {resume.campus.map((item) => (
              <div key={item.id}>
                <div className="flex justify-between items-baseline gap-2">
                  <div className="font-bold text-slate-950">
                    {item.organization}
                    {item.role && <span className="font-semibold text-slate-800"> · {item.role}</span>}
                  </div>
                  <div className="text-slate-800 font-semibold shrink-0" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(item.startDate, item.endDate)}
                  </div>
                </div>
                <CompactBullets bullets={item.bullets} />
              </div>
            ))}
          </div>
        )}

        {key === 'skills' && (
          <div className="flex flex-col gap-0.5">
            {resume.skills
              .filter((s) => s.category.trim() || s.items.trim())
              .map((skill) => (
                <div key={skill.id} className="text-slate-900">
                  {skill.category && <span className="font-bold">{skill.category}：</span>}
                  <span>{skill.items}</span>
                </div>
              ))}
          </div>
        )}

        {key === 'summary' && (
          <p className="text-slate-900 whitespace-pre-line">
            <FormattedText text={resume.summary} />
          </p>
        )}
      </section>
    );
  };

  return (
    <div style={{ fontSize: 'calc(var(--r-body-size) * 0.95)', lineHeight: 'calc(var(--r-line-height) - 0.08)' }}>
      <header className="border-b-2 border-slate-950 pb-1.5 flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2.5">
            <h1 className="font-bold text-slate-950" style={{ fontSize: 'calc(var(--r-name-size) * 0.94)' }}>
              {basics.fullName || (resume.resumeLang === 'zh' ? '你的姓名' : 'Your Name')}
            </h1>
            {(basics.targetRole || basics.schoolBrief) && (
              <span className="text-slate-800 font-semibold" style={{ fontSize: 'var(--r-meta-size)' }}>
                {[basics.targetRole, basics.schoolBrief].filter(Boolean).join(' · ')}
              </span>
            )}
          </div>
          {contactItems.length > 0 && (
            <div className="text-slate-700 mt-0.5 flex flex-wrap gap-x-2" style={{ fontSize: 'var(--r-meta-size)' }}>
              {contactItems.map((item, idx) => (
                <span key={idx}>
                  {idx > 0 && <span className="mr-2 text-slate-400">|</span>}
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

function CompactBullets({ bullets }: { bullets: string[] }) {
  const clean = bullets.map((b) => b.trim()).filter(Boolean);
  if (clean.length === 0) return null;
  return (
    <ul className="list-disc pl-3.5 mt-0.5 space-y-0 text-slate-900">
      {clean.map((b, i) => (
        <li key={i}>
          <FormattedText text={b} />
        </li>
      ))}
    </ul>
  );
}
