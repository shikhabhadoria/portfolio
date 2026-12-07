import { useState } from 'react'
import { ArrowUpRight, Download, FileText, MapPin } from 'lucide-react'
import { shikhaProfile } from '@/data/profileData'
import {
  REACTOR_NODES,
  type ReactorNodeInfo,
} from '@/data/reactorNodesData'
import { ReactorViewportCard } from './ReactorViewportCard'

export function HeroReactorSection({ onOpenDossier }: { onOpenDossier: () => void }) {
  const [focusedNode, setFocusedNode] = useState<ReactorNodeInfo | null>(REACTOR_NODES[0])

  return (
    <section id="overview" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="paper-grid pointer-events-none absolute inset-0 -z-10" />

      <div className="page-wrap">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-paper-200 bg-white px-3 py-1 text-xs text-ink-700">
              <span className="h-2 w-2 rounded-full bg-sage-600" />
              <span>Open to Software Engineering roles</span>
              <span className="text-paper-300">·</span>
              <span className="inline-flex items-center gap-1 text-ink-500">
                <MapPin className="h-3 w-3" /> India
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-ink-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
              Shikha Bhadoria
              <span className="mt-2 block font-serif italic font-normal text-ink-500 sm:text-4xl">
                Backend systems, applied AI pipelines & open source.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-700 sm:text-[17px]">
              {shikhaProfile.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <button type="button" onClick={onOpenDossier} className="btn-ink">
                <FileText className="h-4 w-4" />
                <span>Resume</span>
              </button>

              <a
                href={shikhaProfile.cvPdfUrl}
                download="Shikha-Bhadoria-CV.pdf"
                className="btn-subtle"
              >
                <Download className="h-4 w-4 text-ink-500" />
                <span>Download PDF</span>
              </a>

              <a
                href={shikhaProfile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-subtle"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-400" />
              </a>

              <a
                href={shikhaProfile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-subtle"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-400" />
              </a>
            </div>
          </div>

          <ReactorViewportCard
            stage="all"
            burstTick={0}
            focusedNode={focusedNode}
            onSelectNode={setFocusedNode}
          />
        </div>
      </div>
    </section>
  )
}

