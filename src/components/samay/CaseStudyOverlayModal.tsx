import { useEffect, useRef } from 'react'
import type { VrWorkItem } from '@/data/vrWorkData'

export function CaseStudyOverlayModal({
  project,
  onClose,
}: {
  project: VrWorkItem | null
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (project) {
      if (!d.open) d.showModal()
    } else if (d.open) {
      d.close()
    }
  }, [project])

  return (
    <dialog
      ref={dialogRef}
      className="case-overlay"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClose={onClose}
    >
      {project && (
        <>
          <div className="case-overlay-bar">
            <span>{project.org} · Case Study</span>
            <button type="button" onClick={onClose}>
              Close <span aria-hidden="true">×</span>
            </button>
          </div>

          <div className="case-overlay-scroll paper-grain">
            <div className="mx-auto max-w-4xl px-6 py-12 sm:px-12">
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent-ink)]">
                {project.org}
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal text-[var(--color-ink)] sm:text-5xl">
                {project.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[var(--color-ink-dim)]">
                {project.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {project.liveHref && (
                  <a
                    href={project.liveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="snipbox-live"
                  >
                    <span>Visit live deployment</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="snipbox-close"
                >
                  <span>Inspect source / PRs</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[#141212]">
                {project.video ? (
                  <video
                    src={project.video}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full"
                  />
                ) : (
                  <img src={project.image} alt={project.title} className="w-full" />
                )}
              </div>

              <div className="mt-10 grid gap-8 lg:grid-cols-2">
                <div>
                  <h3 className="font-serif text-2xl text-[var(--color-ink)]">
                    Engineering highlights
                  </h3>
                  <ul className="stp-decisions mt-4">
                    {project.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-serif text-2xl text-[var(--color-ink)]">
                    Implementation excerpt
                  </h3>
                  <pre className="mt-4 overflow-x-auto rounded-2xl border border-[var(--color-line)] bg-white p-5 font-mono text-xs leading-relaxed text-[var(--color-ink)]">
                    {project.codeSnippet}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </dialog>
  )
}
