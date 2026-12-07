import { useState } from 'react'
import { BlueprintPreloader } from '@/components/samay/BlueprintPreloader'
import { PaperHero } from '@/components/samay/PaperHero'
import { WorkIntroStage } from '@/components/samay/WorkIntroStage'
import { VrHeadsetDive } from '@/components/samay/VrHeadsetDive'
import { VrCurvedWorkGallery } from '@/components/samay/VrCurvedWorkGallery'
import { InteractiveBrowserSection } from '@/components/samay/InteractiveBrowserSection'
import { OutroAndSummitFooter } from '@/components/samay/OutroAndSummitFooter'
import { PencilProgress } from '@/components/samay/PencilProgress'
import { CaseStudyOverlayModal } from '@/components/samay/CaseStudyOverlayModal'
import { CvDossierModal } from '@/components/modals/CvDossierModal'
import type { VrWorkItem } from '@/data/vrWorkData'

export default function App() {
  const [selectedProject, setSelectedProject] = useState<VrWorkItem | null>(null)
  const [resumeOpen, setResumeOpen] = useState(false)

  return (
    <>
      <BlueprintPreloader />
      <PencilProgress />

      <main>
        <PaperHero onOpenResume={() => setResumeOpen(true)} />
        <WorkIntroStage />
        <VrHeadsetDive />
        <VrCurvedWorkGallery onSelectProject={setSelectedProject} />
        <InteractiveBrowserSection onOpenResume={() => setResumeOpen(true)} />
        <OutroAndSummitFooter onOpenResume={() => setResumeOpen(true)} />
      </main>

      <CaseStudyOverlayModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CvDossierModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  )
}


