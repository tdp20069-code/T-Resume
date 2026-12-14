import type { ResumeData, SectionKey } from '../../types/resume';
import { ContactItem, formatDateRange, FormattedText, hasSectionContent, ResumePhoto } from './ResumeDocument';

export function FreshTemplate({ resume }: { resume: ResumeData }) {
  const { basics } = resume;
  const contactItems = [basics.phone, basics.email, basics.location, basics.link]
    .map((x) => x.trim())
    .filter(Boolean);

  const renderSection = (key: SectionKey) => {
    if (!resume.visibleSections[key] || !hasSectionContent(resume, key)) return null;
    const title = resume.sectionTitles[key];

    return (
      <section key={key} style={{ marginTop: 'var(--r-section-gap)' }}>
        <div className="mb-1.5 flex items-center gap-2">
          <h2
            className="font-bold text-teal-800 bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded-full inline-block"
            style={{ fontSize: 'var(--r-heading-size)' }}
          >
            {title}
          </h2>
          <div className="flex-1 h-px bg-teal-100" />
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
                  <div className="text-teal-700 font-medium shrink-0" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(edu.startDate, edu.endDate)}
                  </div>
                </div>
                {edu.gpaOrRank && (
                  <div className="text-slate-600" style={{ fontSize: 'var(--r-meta-size)' }}>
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
                    {item.role && <span className="font-normal text-teal-800"> · {item.role}</span>}
                    {item.location && (
                      <span className="font-normal text-slate-500" style={{ fontSize: 'var(--r-meta-size)' }}>
                        {' '}
                        ({item.location})
                      </span>
                    )}
                  </div>
                  <div className="text-teal-700 font-medium shrink-0" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(item.startDate, item.endDate)}
                  </div>
                </div>
                {item.contextLine?.trim() && (
                  <div className="text-slate-600 mt-0.5 italic" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {item.contextLine}
                  </div>
                )}
                <FreshBullets bullets={item.bullets} />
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
                    {item.role && <span className="font-normal text-teal-800"> · {item.role}</span>}
                    {item.techOrContext && (
                      <span className="font-normal text-slate-500" style={{ fontSize: 'var(--r-meta-size)' }}>
                        {' | '}
                        {item.techOrContext}
                      </span>
                    )}
                  </div>
                  <div className="text-teal-700 font-medium shrink-0" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(item.startDate, item.endDate)}
                  </div>
                </div>
                {item.contextLine?.trim() && (
                  <div className="text-slate-600 mt-0.5 italic" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {item.contextLine}
                  </div>
                )}
                <FreshBullets bullets={item.bullets} />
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
                    {item.role && <span className="font-normal text-teal-800"> · {item.role}</span>}
                  </div>
                  <div className="text-teal-700 font-medium shrink-0" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(item.startDate, item.endDate)}
                  </div>
                </div>
                <FreshBullets bullets={item.bullets} />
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
                  {skill.category && <span className="font-semibold text-teal-900">{skill.category}：</span>}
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
    <div style={{ fontSize: 'var(--r-body-size)', lineHeight: 'var(--r-line-height)' }}>
      {/* Top Full-Bleed Teal Accent Stripe */}
      <div className="h-2 bg-teal-700 w-full" />

      <div style={{ padding: 'var(--r-pad-y) var(--r-pad-x)' }}>
        <header className="bg-teal-50/60 border border-teal-100 rounded-xl px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h1 className="font-bold text-slate-950" style={{ fontSize: 'var(--r-name-size)' }}>
              {basics.fullName || (resume.resumeLang === 'zh' ? '你的姓名' : 'Your Name')}
            </h1>
            {(basics.targetRole || basics.schoolBrief) && (
              <div className="text-teal-800 font-semibold mt-0.5" style={{ fontSize: 'var(--r-body-size)' }}>
                {[basics.targetRole, basics.schoolBrief].filter(Boolean).join(' · ')}
              </div>
            )}
            {contactItems.length > 0 && (
              <div className="text-slate-600 mt-1 flex flex-wrap gap-x-2.5 gap-y-0.5" style={{ fontSize: 'var(--r-meta-size)' }}>
                {contactItems.map((item, idx) => (
                  <span key={idx}>
                    {idx > 0 && <span className="mr-2.5 text-teal-300">|</span>}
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
    </div>
  );
}

function FreshBullets({ bullets }: { bullets: string[] }) {
  const clean = bullets.map((b) => b.trim()).filter(Boolean);
  if (clean.length === 0) return null;
  return (
    <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-slate-800 marker:text-teal-600">
      {clean.map((b, i) => (
        <li key={i}>
          <FormattedText text={b} />
        </li>
      ))}
    </ul>
  );
}
