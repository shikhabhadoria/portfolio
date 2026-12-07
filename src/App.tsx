import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { HeaderHud } from '@/components/layout/HeaderHud'
import { HeroReactorSection } from '@/components/sections/HeroReactorSection'
import { PipelineSimulatorSection } from '@/components/sections/PipelineSimulatorSection'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { OpenSourceSection } from '@/components/sections/OpenSourceSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { SkillsSection } from '@/components/sections/SkillsSection'
import { EducationAndContactSection } from '@/components/sections/EducationAndContactSection'
import { CvDossierModal } from '@/components/modals/CvDossierModal'
import { CommandPaletteModal } from '@/components/modals/CommandPaletteModal'
import { shikhaProfile } from '@/data/profileData'

export default function App() {
  const [dossierOpen, setDossierOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="relative min-h-screen bg-paper-50 text-ink-700">
      <HeaderHud
        onOpenDossier={() => setDossierOpen(true)}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main>
        <HeroReactorSection onOpenDossier={() => setDossierOpen(true)} />
        <ExperienceSection />
        <ProjectsSection />
        <OpenSourceSection />
        <PipelineSimulatorSection />
        <SkillsSection />
        <EducationAndContactSection onOpenDossier={() => setDossierOpen(true)} />
      </main>

      <footer className="border-t border-paper-200 bg-paper-50 py-10">
        <div className="page-wrap flex flex-wrap items-center justify-between gap-4 text-xs text-ink-400">
          <div>
            <span className="font-medium text-ink-950">{shikhaProfile.name}</span> · Software Engineer
          </div>
          <a
            href="#overview"
            aria-label="Back to top"
            className="btn-subtle px-3 py-1.5 text-xs"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Top</span>
          </a>
        </div>
      </footer>

      <CvDossierModal open={dossierOpen} onClose={() => setDossierOpen(false)} />
      <CommandPaletteModal
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onOpenDossier={() => setDossierOpen(true)}
      />
    </div>
  )
}

