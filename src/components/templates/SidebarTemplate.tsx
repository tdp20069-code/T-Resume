import type { ResumeData, SectionKey } from '../../types/resume';
import { ContactItem, formatDateRange, FormattedText, hasSectionContent, ResumePhoto } from './ResumeDocument';

export function SidebarTemplate({ resume }: { resume: ResumeData }) {
  const { basics } = resume;
  const contactItems = [basics.phone, basics.email, basics.location, basics.link]
    .map((x) => x.trim())
    .filter(Boolean);

  const mainSections: SectionKey[] = resume.sectionOrder.filter(
    (k): k is 'education' | 'internship' | 'projects' | 'campus' =>
      k !== 'skills' && k !== 'summary',
  );

  const showSkills = resume.visibleSections.skills && hasSectionContent(resume, 'skills');
  const showSummary = resume.visibleSections.summary && hasSectionContent(resume, 'summary');

  const renderMainSection = (key: SectionKey) => {
    if (!resume.visibleSections[key] || !hasSectionContent(resume, key)) return null;
    const title = resume.sectionTitles[key];

    return (
      <section key={key} style={{ marginTop: 'var(--r-section-gap)' }} className="first:mt-0">
        <div className="flex items-center gap-2 mb-1.5">
          <h2
            className="font-bold text-slate-900 tracking-wide uppercase"
            style={{ fontSize: 'var(--r-heading-size)' }}
          >
            {title}
          </h2>
          <div className="flex-1 h-px bg-slate-300" />
        </div>

        {key === 'education' && (
          <div className="flex flex-col" style={{ gap: 'var(--r-item-gap)' }}>
            {resume.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline gap-2">
                  <div className="font-semibold text-slate-900">
                    {edu.school}
                    {(edu.major || edu.degree) && (
                      <span className="font-normal text-slate-700">
                        {' · '}
                        {[edu.major, edu.degree].filter(Boolean).join(' · ')}
                      </span>
                    )}
                  </div>
                  <div className="text-slate-500 shrink-0" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(edu.startDate, edu.endDate)}
                  </div>
                </div>
                {edu.gpaOrRank && (
                  <div className="text-slate-700" style={{ fontSize: 'var(--r-meta-size)' }}>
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
                  <div className="font-semibold text-slate-900">
                    {item.company}
                    {item.role && <span className="font-normal text-slate-700"> · {item.role}</span>}
                    {item.location && (
                      <span className="font-normal text-slate-500" style={{ fontSize: 'var(--r-meta-size)' }}>
                        {' '}
                        ({item.location})
                      </span>
                    )}
                  </div>
                  <div className="text-slate-500 shrink-0" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(item.startDate, item.endDate)}
                  </div>
                </div>
                {item.contextLine?.trim() && (
                  <div className="text-slate-600 mt-0.5 italic" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {item.contextLine}
                  </div>
                )}
                <SidebarBullets bullets={item.bullets} />
              </div>
            ))}
          </div>
        )}

        {key === 'projects' && (
          <div className="flex flex-col" style={{ gap: 'var(--r-item-gap)' }}>
            {resume.projects.map((item) => (
              <div key={item.id}>
                <div className="flex justify-between items-baseline gap-2">
                  <div className="font-semibold text-slate-900">
                    {item.name}
                    {item.role && <span className="font-normal text-slate-700"> · {item.role}</span>}
                  </div>
                  <div className="text-slate-500 shrink-0" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(item.startDate, item.endDate)}
                  </div>
                </div>
                {item.techOrContext && (
                  <div className="text-slate-600 font-medium" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {item.techOrContext}
                  </div>
                )}
                {item.contextLine?.trim() && (
                  <div className="text-slate-600 mt-0.5 italic" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {item.contextLine}
                  </div>
                )}
                <SidebarBullets bullets={item.bullets} />
              </div>
            ))}
          </div>
        )}

        {key === 'campus' && (
          <div className="flex flex-col" style={{ gap: 'var(--r-item-gap)' }}>
            {resume.campus.map((item) => (
              <div key={item.id}>
                <div className="flex justify-between items-baseline gap-2">
                  <div className="font-semibold text-slate-900">
                    {item.organization}
                    {item.role && <span className="font-normal text-slate-700"> · {item.role}</span>}
                  </div>
                  <div className="text-slate-500 shrink-0" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(item.startDate, item.endDate)}
                  </div>
                </div>
                <SidebarBullets bullets={item.bullets} />
              </div>
            ))}
          </div>
        )}
      </section>
    );
  };

  return (
    <div
      className="grid grid-cols-12 min-h-[296.5mm]"
      style={{ fontSize: 'var(--r-body-size)', lineHeight: 'var(--r-line-height)' }}
    >
      {/* Left Tinted Sidebar */}
      <aside
        className="col-span-4 bg-slate-100 border-r border-slate-200 text-slate-800 flex flex-col"
        style={{ padding: 'var(--r-pad-y) 6.5mm' }}
      >
        <div className="flex flex-col items-start gap-2.5 pb-3 border-b border-slate-300/80">
          <ResumePhoto basics={basics} />
          <div>
            <h1 className="font-bold text-slate-950 leading-tight" style={{ fontSize: 'var(--r-name-size)' }}>
              {basics.fullName || (resume.resumeLang === 'zh' ? '你的姓名' : 'Your Name')}
            </h1>
            {basics.targetRole && (
              <div className="font-semibold text-indigo-700 mt-1" style={{ fontSize: 'var(--r-body-size)' }}>
                {basics.targetRole}
              </div>
            )}
            {basics.schoolBrief && (
              <div className="text-slate-600 mt-0.5" style={{ fontSize: 'var(--r-meta-size)' }}>
                {basics.schoolBrief}
              </div>
            )}
          </div>
        </div>

        {contactItems.length > 0 && (
          <div className="mt-3 space-y-1 text-slate-700 break-all" style={{ fontSize: 'var(--r-meta-size)' }}>
            {contactItems.map((item, idx) => (
              <div key={idx} className="leading-snug">
                <ContactItem value={item} />
              </div>
            ))}
          </div>
        )}

        {showSkills && (
          <div style={{ marginTop: 'var(--r-section-gap)' }}>
            <h2
              className="font-bold text-slate-900 border-b border-slate-300 pb-0.5 mb-1.5"
              style={{ fontSize: 'var(--r-heading-size)' }}
            >
              {resume.sectionTitles.skills}
            </h2>
            <div className="space-y-1.5" style={{ fontSize: 'var(--r-meta-size)' }}>
              {resume.skills
                .filter((s) => s.category.trim() || s.items.trim())
                .map((skill) => (
                  <div key={skill.id}>
                    {skill.category && (
                      <div className="font-semibold text-slate-900">{skill.category}</div>
                    )}
                    <div className="text-slate-700 leading-snug">{skill.items}</div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {showSummary && (
          <div style={{ marginTop: 'var(--r-section-gap)' }}>
            <h2
              className="font-bold text-slate-900 border-b border-slate-300 pb-0.5 mb-1.5"
              style={{ fontSize: 'var(--r-heading-size)' }}
            >
              {resume.sectionTitles.summary}
            </h2>
            <p className="text-slate-700 whitespace-pre-line leading-snug" style={{ fontSize: 'var(--r-meta-size)' }}>
              <FormattedText text={resume.summary} />
            </p>
          </div>
        )}
      </aside>

      {/* Right Main Chronological Content */}
      <main
        className="col-span-8 bg-white"
        style={{ padding: 'var(--r-pad-y) var(--r-pad-x) var(--r-pad-y) 8mm' }}
      >
        {mainSections.map(renderMainSection)}
      </main>
    </div>
  );
}

function SidebarBullets({ bullets }: { bullets: string[] }) {
  const clean = bullets.map((b) => b.trim()).filter(Boolean);
  if (clean.length === 0) return null;
  return (
    <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-slate-800 marker:text-slate-500">
      {clean.map((b, i) => (
        <li key={i}>
          <FormattedText text={b} />
        </li>
      ))}
    </ul>
  );
}
