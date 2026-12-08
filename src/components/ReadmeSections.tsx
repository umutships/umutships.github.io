import { ArrowUpRight, ExternalLink, Gamepad2, Laptop, Rocket, Terminal } from 'lucide-react';
import { COPY, PROFILE, PROJECTS, type Lang, type ProjectItem } from '../data/portfolio';
import { TechCompassSection } from './TechCompassSection';

interface ReadmeSectionsProps {
  lang: Lang;
  onSelectProject: (project: ProjectItem) => void;
}

export function ReadmeSections({ lang, onSelectProject }: ReadmeSectionsProps) {
  const t = COPY[lang].readme;
  const gameProjects = PROJECTS.filter((p) => p.category === 'game');
  const softwareProjects = PROJECTS.filter((p) => p.category === 'software');
  const linuxProjects = PROJECTS.filter((p) => p.category === 'linux');

  return (
    <div className="space-y-10">
      {/* Hi, I'm Umut */}
      <section id="about" className="scroll-mt-24">
        <h2 className="text-2xl font-bold tracking-tight text-[var(--text-heading)] pb-3 border-b border-[var(--border-color)]">
          {t.greeting}
        </h2>
        <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-[var(--text-body)] max-w-[68ch]">
          <p>{t.bio1}</p>
          <p>{t.bio2}</p>
        </div>
      </section>

      {/* Areas of Interest */}
      <section id="interests" className="scroll-mt-24">
        <h3 className="text-xl font-semibold tracking-tight text-[var(--text-heading)] pb-2.5 border-b border-[var(--border-color)]">
          {t.interestsTitle}
        </h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {t.interests.map((item) => (
            <div
              key={item.area}
              className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface-soft)] p-4 transition-colors hover:border-[var(--accent-color)]/50"
            >
              <h4 className="text-sm font-semibold text-[var(--text-heading)]">{item.area}</h4>
              <p className="mt-1 font-mono text-xs text-[var(--accent-color)]">{item.tools}</p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">{item.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="scroll-mt-24 space-y-8">
        {/* Game Development Table */}
        <div>
          <div className="flex items-center gap-2 pb-2.5 border-b border-[var(--border-color)]">
            <Gamepad2 className="h-4 w-4 text-[var(--accent-color)]" aria-hidden="true" />
            <h3 className="text-xl font-semibold tracking-tight text-[var(--text-heading)]">
              {t.gameDevTitle}
            </h3>
          </div>

          <div className="mt-4 overflow-x-auto rounded-lg border border-[var(--border-color)]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border-color)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-heading)]">
                  <th className="px-4 py-3">{t.tableHeaders.project}</th>
                  <th className="px-4 py-3">{t.tableHeaders.description}</th>
                  <th className="px-4 py-3">{t.tableHeaders.role}</th>
                  <th className="px-4 py-3 text-right">{t.tableHeaders.tech}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-color)] bg-[var(--bg-canvas)]">
                {gameProjects.map((project) => (
                  <tr
                    key={project.id}
                    className="group transition-colors hover:bg-[var(--bg-surface-hover)]"
                  >
                    <td className="px-4 py-3.5 align-top font-medium whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1 text-[var(--link-color)] hover:underline cursor-pointer"
                      >
                        <span>{project.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                      </button>
                    </td>
                    <td className="px-4 py-3.5 align-top text-[var(--text-body)]">
                      {project.description[lang]}
                    </td>
                    <td className="px-4 py-3.5 align-top text-[var(--text-muted)]">
                      {project.role[lang]}
                    </td>
                    <td className="px-4 py-3.5 align-top text-right font-mono text-xs text-[var(--text-muted)] whitespace-nowrap">
                      {project.stack.join(' · ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Projects Table */}
        <div>
          <div className="flex items-center gap-2 pb-2.5 border-b border-[var(--border-color)]">
            <Rocket className="h-4 w-4 text-[var(--link-color)]" aria-hidden="true" />
            <h3 className="text-xl font-semibold tracking-tight text-[var(--text-heading)]">
              {t.selectedProjectsTitle}
            </h3>
          </div>

          <div className="mt-4 overflow-x-auto rounded-lg border border-[var(--border-color)]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border-color)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-heading)]">
                  <th className="px-4 py-3">{t.tableHeaders.project}</th>
                  <th className="px-4 py-3">{t.tableHeaders.description}</th>
                  <th className="px-4 py-3 text-right">{t.tableHeaders.tech}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-color)] bg-[var(--bg-canvas)]">
                {softwareProjects.map((project) => (
                  <tr
                    key={project.id}
                    className="group transition-colors hover:bg-[var(--bg-surface-hover)]"
                  >
                    <td className="px-4 py-3.5 align-top whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-1 font-medium text-[var(--link-color)] hover:underline cursor-pointer"
                        >
                          <span>{project.name}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                        </button>
                        {project.liveUrl && (
                          <>
                            <span className="text-[var(--text-faint)]" aria-hidden="true">·</span>
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent-color)] hover:underline"
                            >
                              <span>{t.liveBadge}</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          </>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 align-top text-[var(--text-body)]">
                      {project.description[lang]}
                    </td>
                    <td className="px-4 py-3.5 align-top text-right font-mono text-xs text-[var(--text-muted)] whitespace-nowrap">
                      {project.stack.join(' · ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Linux & Customization Table */}
        <div>
          <div className="flex items-center gap-2 pb-2.5 border-b border-[var(--border-color)]">
            <Terminal className="h-4 w-4 text-[var(--accent-color)]" aria-hidden="true" />
            <h3 className="text-xl font-semibold tracking-tight text-[var(--text-heading)]">
              {t.linuxCustomizationTitle}
            </h3>
          </div>

          <div className="mt-4 overflow-x-auto rounded-lg border border-[var(--border-color)]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border-color)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-heading)]">
                  <th className="px-4 py-3">{t.tableHeaders.project}</th>
                  <th className="px-4 py-3">{t.tableHeaders.description}</th>
                  <th className="px-4 py-3 text-right">{t.tableHeaders.tech}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-color)] bg-[var(--bg-canvas)]">
                {linuxProjects.map((project) => (
                  <tr
                    key={project.id}
                    className="group transition-colors hover:bg-[var(--bg-surface-hover)]"
                  >
                    <td className="px-4 py-3.5 align-top whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1 font-medium text-[var(--link-color)] hover:underline cursor-pointer"
                      >
                        <span>{project.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                      </button>
                    </td>
                    <td className="px-4 py-3.5 align-top text-[var(--text-body)]">
                      {project.description[lang]}
                    </td>
                    <td className="px-4 py-3.5 align-top text-right font-mono text-xs text-[var(--text-muted)] whitespace-nowrap">
                      {project.stack.join(' · ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Connect Section */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 pb-2.5 border-b border-[var(--border-color)]">
          <Laptop className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
          <h3 className="text-xl font-semibold tracking-tight text-[var(--text-heading)]">
            {t.connectTitle}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-sm">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--link-color)] hover:underline"
          >
            <span>LinkedIn</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
          </a>
          <span className="text-[var(--border-color)]" aria-hidden="true">·</span>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--link-color)] hover:underline"
          >
            <span>GitHub</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
          </a>
          <span className="text-[var(--border-color)]" aria-hidden="true">·</span>
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-[var(--link-color)] hover:underline"
          >
            {PROFILE.email}
          </a>
        </div>
      </section>

      {/* Captain's Nautical Tech Compass */}
      <TechCompassSection lang={lang} />
    </div>
  );
}
