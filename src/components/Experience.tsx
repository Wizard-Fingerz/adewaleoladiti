'use client';

import { useState } from 'react';
import { experience, additionalExperience } from '@/data/experience';
import ScrollReveal from './ScrollReveal';

export default function Experience() {
  const [expandedRole, setExpandedRole] = useState<string | null>(null);

  const toggleRole = (organization: string) => {
    setExpandedRole((prev) => (prev === organization ? null : organization));
  };

  return (
    <section id="experience" className="py-32 px-5 sm:px-8 md:px-16 lg:px-24 bg-white">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <ScrollReveal>
          <div className="mb-20 flex flex-col items-center text-center">
            <div className="section-label mb-4">Career</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-[#0B0B0B] tracking-tight">
              Experience
            </h2>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 top-6 bottom-6 w-px bg-gradient-to-b from-[#C8A85A] via-[#C8A85A]/30 to-transparent" />

          <div className="space-y-0">
            {experience.map((exp, index) => {
              const isExpanded = expandedRole === exp.organization;

              return (
                <ScrollReveal key={exp.organization} delay={index * 80}>
                  <div className="relative pl-16 pb-14 last:pb-0 group timeline-item">
                    {/* Timeline dot */}
                    <div className="absolute left-[14px] top-1 timeline-dot" />

                    {/* Date */}
                    {exp.startDate !== '[CONTENT NEEDED]' && (
                      <div className="mb-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8A85A] uppercase tracking-[0.12em]">
                          {exp.startDate}
                          {exp.endDate && exp.endDate !== '[CONTENT NEEDED]' && ` – ${exp.endDate}`}
                        </span>
                      </div>
                    )}

                    {/* Content */}
                    <div
                      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                        isExpanded
                          ? 'bg-white border-[#C8A85A]/40 shadow-lg shadow-[#C8A85A]/5'
                          : 'border-[#0B0B0B]/[0.06] bg-[#F7F5F0]/50 hover:bg-white hover:border-[#0B0B0B]/10 hover:shadow-md card-hover'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleRole(exp.organization)}
                        aria-expanded={isExpanded}
                        className="w-full text-left p-6 group/card"
                      >
                        <div className="flex items-start justify-between gap-4 mb-4">
                          <div className="min-w-0">
                            <h3 className="text-xl font-semibold text-[#0B0B0B] tracking-tight mb-1 group-hover/card:text-[#C8A85A] transition-colors duration-300">
                              {exp.role}
                            </h3>
                            <p className="text-[#8A8A8A] text-sm">
                              {exp.organization}
                              {exp.location && ` · ${exp.location}`}
                            </p>
                          </div>

                          <div className="flex items-center gap-2.5 flex-shrink-0">
                            <span className="hidden sm:inline-block text-xs font-semibold text-[#8A8A8A] uppercase tracking-[0.1em] px-3 py-1 bg-[#0B0B0B]/[0.04] rounded-full">
                              {exp.category}
                            </span>
                            <span
                              className={`w-9 h-9 rounded-full border transition-all duration-300 flex items-center justify-center ${
                                isExpanded
                                  ? 'bg-[#C8A85A] border-[#C8A85A] text-white'
                                  : 'border-[#0B0B0B]/15 text-[#0B0B0B]/40 group-hover/card:border-[#C8A85A]/50 group-hover/card:text-[#C8A85A]'
                              }`}
                            >
                              <svg
                                className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </span>
                          </div>
                        </div>

                        <div className="sm:hidden mb-3">
                          <span className="inline-block text-xs font-semibold text-[#8A8A8A] uppercase tracking-[0.1em] px-3 py-1 bg-[#0B0B0B]/[0.04] rounded-full">
                            {exp.category}
                          </span>
                        </div>

                        <p className="text-[#0B0B0B]/65 leading-relaxed mb-4">{exp.description}</p>

                        {exp.clients && exp.clients.length > 0 && (
                          <div className="mb-4 flex flex-wrap items-center gap-1.5">
                            <span className="text-xs font-semibold text-[#8A8A8A] uppercase tracking-[0.08em] mr-1">
                              Clients:
                            </span>
                            {exp.clients.map((client) => (
                              <span
                                key={client.organization}
                                className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#C8A85A]/10 text-[#8A6D29] border border-[#C8A85A]/20"
                              >
                                {client.organization}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="flex flex-wrap gap-2 mb-4">
                          {exp.technologies.map((tech) => (
                            <span key={tech} className="tag">{tech}</span>
                          ))}
                        </div>

                        <div className="flex items-center gap-1.5 text-xs font-medium text-[#8A8A8A] group-hover/card:text-[#C8A85A] transition-colors duration-200">
                          <span>{isExpanded ? 'Hide details' : 'View responsibilities & details'}</span>
                        </div>
                      </button>

                      {/* Expandable Details */}
                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                          isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="border-t border-[#0B0B0B]/[0.06] mx-6" />
                          <div className="p-6 space-y-7 bg-[#F7F5F0]/35">
                            {/* Consolidated Client Engagements */}
                            {exp.clients && exp.clients.length > 0 && (
                              <div>
                                <div className="section-label mb-4">Client Engagements</div>
                                <div className="grid sm:grid-cols-2 gap-3.5">
                                  {exp.clients.map((client) => (
                                    <div
                                      key={client.organization}
                                      className="p-4 rounded-xl bg-white border border-[#0B0B0B]/[0.07]"
                                    >
                                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                                        <h4 className="text-sm font-semibold text-[#0B0B0B]">
                                          {client.organization}
                                        </h4>
                                        <span className="text-xs font-medium text-[#C8A85A]">
                                          {client.period}
                                        </span>
                                      </div>
                                      <p className="text-xs font-medium text-[#8A8A8A] mb-2">
                                        {client.role}
                                      </p>
                                      <p className="text-xs text-[#0B0B0B]/70 leading-relaxed">
                                        {client.summary}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Key Projects */}
                            {exp.keyProjects && exp.keyProjects.length > 0 && (
                              <div>
                                <div className="section-label mb-4">Key Projects</div>
                                <div className="grid sm:grid-cols-2 gap-3.5">
                                  {exp.keyProjects.map((project) => (
                                    <div
                                      key={project.name}
                                      className="p-4 rounded-xl border"
                                      style={{
                                        background: 'rgba(200,168,90,0.06)',
                                        borderColor: 'rgba(200,168,90,0.2)'
                                      }}
                                    >
                                      <h4 className="text-sm font-semibold text-[#0B0B0B] mb-1.5">
                                        {project.name}
                                      </h4>
                                      <p className="text-xs text-[#0B0B0B]/70 leading-relaxed">
                                        {project.description}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Grouped Responsibilities (e.g., Boch Systems) */}
                            {exp.responsibilityGroups && exp.responsibilityGroups.length > 0 ? (
                              <div>
                                <div className="section-label mb-4">Key Responsibilities &amp; Contributions</div>
                                <div className="grid md:grid-cols-2 gap-4">
                                  {exp.responsibilityGroups.map((group, groupIndex) => (
                                    <div
                                      key={group.title}
                                      className="p-5 rounded-xl bg-white border border-[#0B0B0B]/[0.07]"
                                    >
                                      <h4 className="text-sm font-semibold text-[#0B0B0B] mb-3 flex items-baseline gap-2">
                                        <span className="text-xs font-semibold text-[#C8A85A]">
                                          {String(groupIndex + 1).padStart(2, '0')}
                                        </span>
                                        <span>{group.title}</span>
                                      </h4>
                                      <ul className="space-y-2">
                                        {group.items.map((item) => (
                                          <li
                                            key={item}
                                            className="flex items-start gap-2.5 text-xs text-[#0B0B0B]/70 leading-relaxed"
                                          >
                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C8A85A] flex-shrink-0" />
                                            <span>{item}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ) : (
                              exp.responsibilities.length > 0 && (
                                <div>
                                  <div className="section-label mb-4">Key Responsibilities</div>
                                  <ul className="space-y-2">
                                    {exp.responsibilities.map((resp) => (
                                      <li
                                        key={resp}
                                        className="flex items-start gap-3 text-sm text-[#0B0B0B]/70 leading-relaxed"
                                      >
                                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C8A85A] flex-shrink-0" />
                                        <span>{resp}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )
                            )}

                            {/* Core Technical Competencies */}
                            {exp.competencies && exp.competencies.length > 0 && (
                              <div>
                                <div className="section-label mb-3">Core Technical Competencies</div>
                                <div className="flex flex-wrap gap-2">
                                  {exp.competencies.map((comp) => (
                                    <span
                                      key={comp}
                                      className="text-xs px-3 py-1 rounded-full bg-white text-[#0B0B0B]/70 border border-[#0B0B0B]/[0.08]"
                                    >
                                      {comp}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* Additional Experience */}
        <ScrollReveal delay={100}>
          <div className="mt-24 pt-16 border-t border-[#0B0B0B]/[0.07] flex flex-col items-center text-center">
            <div className="section-label mb-6">Additional</div>
            <h3 className="text-2xl font-semibold text-[#0B0B0B] mb-10 tracking-tight">Other Roles &amp; Projects</h3>
            <div className="grid md:grid-cols-2 gap-5">
              {additionalExperience.map((exp) => (
                <div
                  key={exp.title}
                  className="card-hover gradient-border p-6 bg-white rounded-2xl border border-[#0B0B0B]/[0.07] hover:border-[#C8A85A]/20"
                >
                  <h4 className="text-base font-semibold text-[#0B0B0B] mb-1">{exp.title}</h4>
                  <p className="text-[#8A8A8A] text-sm mb-3">{exp.organization}</p>
                  <p className="text-[#0B0B0B]/65 text-sm leading-relaxed mb-4">{exp.description}</p>

                  {exp.dates && exp.dates !== '[CONTENT NEEDED]' && (
                    <p className="text-xs text-[#C8A85A] font-medium">{exp.dates}</p>
                  )}

                  {exp.institutions && (
                    <div className="mt-4 pt-4 border-t border-[#0B0B0B]/[0.06]">
                      <p className="text-xs text-[#8A8A8A] uppercase tracking-[0.1em] font-semibold mb-2">Institutions</p>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.institutions.map((inst) => (
                          <span key={inst} className="text-xs px-2.5 py-1 bg-[#0B0B0B]/[0.04] text-[#0B0B0B]/60 rounded-full">{inst}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
