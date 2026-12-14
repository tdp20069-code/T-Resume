import type { ResumeData, SectionKey } from '../../types/resume';
import { ContactItem, formatDateRange, FormattedText, hasSectionContent, ResumePhoto } from './ResumeDocument';

const SERIF_FONT = 'Georgia, "Songti SC", "STSong", "SimSun", "Noto Serif SC", serif';

export function AcademicTemplate({ resume }: { resume: ResumeData }) {
  const { basics } = resume;
  const contactItems = [basics.phone, basics.email, basics.location, basics.link]
    .map((x) => x.trim())
    .filter(Boolean);
  const hasPhoto = Boolean(basics.photo && basics.showPhoto !== false);

  const renderSection = (key: SectionKey) => {
    if (!resume.visibleSections[key] || !hasSectionContent(resume, key)) return null;
    const title = resume.sectionTitles[key];

    return (
      <section key={key} style={{ marginTop: 'var(--r-section-gap)' }}>
        <h2
          className="font-bold text-slate-950 border-b border-slate-900 pb-0.5 mb-1.5 tracking-wide"
          style={{ fontSize: 'var(--r-heading-size)', fontFamily: SERIF_FONT }}
        >
          {title}
        </h2>

        {key === 'education' && (
          <div className="flex flex-col" style={{ gap: 'var(--r-item-gap)' }}>
            {resume.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline gap-2">
                  <div className="font-semibold text-slate-950">
                    {edu.school}
                    {(edu.major || edu.degree) && (
                      <span className="font-normal text-slate-800">
                        {' — '}
                        {[edu.major, edu.degree].filter(Boolean).join(', ')}
                      </span>
                    )}
                  </div>
                  <div className="text-slate-700 shrink-0 italic" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(edu.startDate, edu.endDate)}
                  </div>
                </div>
                {edu.gpaOrRank && (
                  <div className="text-slate-800" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {edu.gpaOrRank}
                  </div>
                )}
                {edu.highlights && <div className="text-slate-800 mt-0.5">{edu.highlights}</div>}
              </div>
            ))}
          </div>
        )}

        {key === 'internship' && (
          <div className="flex flex-col" style={{ gap: 'var(--r-item-gap)' }}>
            {resume.internship.map((item) => (
              <div key={item.id}>
                <div className="flex justify-between items-baseline gap-2">
                  <div className="font-semibold text-slate-950">
                    {item.company}
                    {item.role && <span className="font-normal italic text-slate-800">, {item.role}</span>}
                    {item.location && (
                      <span className="font-normal text-slate-600" style={{ fontSize: 'var(--r-meta-size)' }}>
                        {' '}
                        ({item.location})
                      </span>
                    )}
                  </div>
                  <div className="text-slate-700 shrink-0 italic" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(item.startDate, item.endDate)}
                  </div>
                </div>
                {item.contextLine?.trim() && (
                  <div className="text-slate-700 mt-0.5 italic" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {item.contextLine}
                  </div>
                )}
                <AcademicBullets bullets={item.bullets} />
              </div>
            ))}
          </div>
        )}

        {key === 'projects' && (
          <div className="flex flex-col" style={{ gap: 'var(--r-item-gap)' }}>
            {resume.projects.map((item) => (
              <div key={item.id}>
                <div className="flex justify-between items-baseline gap-2">
                  <div className="font-semibold text-slate-950">
                    {item.name}
                    {item.role && <span className="font-normal italic text-slate-800"> · {item.role}</span>}
                    {item.techOrContext && (
                      <span className="font-normal text-slate-600" style={{ fontSize: 'var(--r-meta-size)' }}>
                        {' · '}
                        {item.techOrContext}
                      </span>
                    )}
                  </div>
                  <div className="text-slate-700 shrink-0 italic" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(item.startDate, item.endDate)}
                  </div>
                </div>
                {item.contextLine?.trim() && (
                  <div className="text-slate-700 mt-0.5 italic" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {item.contextLine}
                  </div>
                )}
                <AcademicBullets bullets={item.bullets} />
              </div>
            ))}
          </div>
        )}

        {key === 'campus' && (
          <div className="flex flex-col" style={{ gap: 'var(--r-item-gap)' }}>
            {resume.campus.map((item) => (
              <div key={item.id}>
                <div className="flex justify-between items-baseline gap-2">
                  <div className="font-semibold text-slate-950">
                    {item.organization}
                    {item.role && <span className="font-normal italic text-slate-800"> · {item.role}</span>}
                  </div>
                  <div className="text-slate-700 shrink-0 italic" style={{ fontSize: 'var(--r-meta-size)' }}>
                    {formatDateRange(item.startDate, item.endDate)}
                  </div>
                </div>
                <AcademicBullets bullets={item.bullets} />
              </div>
            ))}
          </div>
        )}

        {key === 'skills' && (
          <div className="flex flex-col gap-1">
            {resume.skills
              .filter((s) => s.category.trim() || s.items.trim())
              .map((skill) => (
                <div key={skill.id} className="text-slate-900">
                  {skill.category && <span className="font-semibold">{skill.category}：</span>}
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
    <div>
      {hasPhoto ? (
        <header className="border-b-4 border-double border-slate-900 pb-2.5 flex items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h1
              className="font-bold text-slate-950 tracking-wide"
              style={{ fontSize: 'var(--r-name-size)', fontFamily: SERIF_FONT }}
            >
              {basics.fullName || (resume.resumeLang === 'zh' ? '你的姓名' : 'Your Name')}
            </h1>
            {(basics.targetRole || basics.schoolBrief) && (
              <div className="text-slate-800 font-medium mt-0.5" style={{ fontSize: 'var(--r-body-size)' }}>
                {[basics.targetRole, basics.schoolBrief].filter(Boolean).join(' · ')}
              </div>
            )}
            {contactItems.length > 0 && (
              <div className="text-slate-700 mt-1 flex flex-wrap gap-x-2.5 gap-y-0.5" style={{ fontSize: 'var(--r-meta-size)' }}>
                {contactItems.map((item, idx) => (
                  <span key={idx}>
                    {idx > 0 && <span className="mr-2.5 text-slate-400">·</span>}
                    <ContactItem value={item} />
                  </span>
                ))}
              </div>
            )}
          </div>
          <ResumePhoto basics={basics} />
        </header>
      ) : (
        <header className="text-center border-b-4 border-double border-slate-900 pb-2.5">
          <h1
            className="font-bold text-slate-950 tracking-wide"
            style={{ fontSize: 'var(--r-name-size)', fontFamily: SERIF_FONT }}
          >
            {basics.fullName || (resume.resumeLang === 'zh' ? '你的姓名' : 'Your Name')}
          </h1>
          {(basics.targetRole || basics.schoolBrief) && (
            <div className="text-slate-800 font-medium mt-0.5" style={{ fontSize: 'var(--r-body-size)' }}>
              {[basics.targetRole, basics.schoolBrief].filter(Boolean).join(' · ')}
            </div>
          )}
          {contactItems.length > 0 && (
            <div className="text-slate-700 mt-1 flex flex-wrap justify-center gap-x-2.5 gap-y-0.5" style={{ fontSize: 'var(--r-meta-size)' }}>
              {contactItems.map((item, idx) => (
                <span key={idx}>
                  {idx > 0 && <span className="mr-2.5 text-slate-400">·</span>}
                  {item}
                </span>
              ))}
            </div>
          )}
        </header>
      )}

      {resume.sectionOrder.map(renderSection)}
    </div>
  );
}

function AcademicBullets({ bullets }: { bullets: string[] }) {
  const clean = bullets.map((b) => b.trim()).filter(Boolean);
  if (clean.length === 0) return null;
  return (
    <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-slate-900">
      {clean.map((b, i) => (
        <li key={i}>
          <FormattedText text={b} />
        </li>
      ))}
    </ul>
  );
}
