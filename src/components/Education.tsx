
import { GraduationCap, ExternalLink } from 'lucide-react'
import { certificates, education } from '../data'
import { Section } from './Section'

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title="Always learning"
      intro="Completed training and certifications supporting my work in C#/.NET development and DevOps."
    >
      <ul className="grid gap-6 sm:grid-cols-2">
        {education.map((item) => (
          <li
            key={item.school}
            className="reveal flex gap-4 rounded-2xl border border-border bg-surface p-6 shadow-sm"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
              <GraduationCap className="size-5" aria-hidden="true" />
            </span>

            <div>
              <h3 className="font-semibold tracking-tight">{item.school}</h3>
              <p className="mt-0.5 text-muted">{item.degree}</p>

              {'achievement' in item && item.achievement && (
                <p className="mt-2 inline-flex rounded-full border border-accent/30 bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">
                  {item.achievement}
                </p>
              )}

              <p className="mt-2 font-mono text-xs text-muted">
                {item.period}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <div className="reveal mt-10 rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-semibold tracking-tight">Certificates</h3>

          <a
            href="https://softuni.bg/users/profile/certificates?username=Kristiyan9359"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-accent hover:underline"
          >
            Software University (SoftUni) ↗
          </a>
        </div>

        <ul className="mt-5 grid gap-x-10 sm:grid-cols-2">
          {certificates.map((cert) => (
            <li
              key={cert.title}
              className="border-t border-border first:border-t-0 sm:[&:nth-child(2)]:border-t-0"
            >
              <div className="flex items-center justify-between gap-4 py-3 text-sm">
                <div className="flex flex-col gap-1">
                  <span className="font-medium">{cert.title}</span>

                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                  >
                    View Certificate
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                </div>

                {cert.issued && (
                  <span className="whitespace-nowrap font-mono text-xs text-muted">
                    {cert.issued}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
