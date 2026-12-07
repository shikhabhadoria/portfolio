import { useEffect, useState } from 'react'
import { FileText, Menu, Search, X } from 'lucide-react'
import { shikhaProfile } from '@/data/profileData'

interface HeaderHudProps {
  onOpenDossier: () => void
  onOpenCommand: () => void
}

const NAV_LINKS = [
  { id: 'overview', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Work' },
  { id: 'opensource', label: 'Open Source' },
  { id: 'simulator', label: 'Notes' },
  { id: 'skills', label: 'Stack' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export function HeaderHud({ onOpenDossier, onOpenCommand }: HeaderHudProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('overview')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        }
      },
      { rootMargin: '-25% 0px -60% 0px' }
    )
    NAV_LINKS.forEach((n) => {
      const el = document.getElementById(n.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-paper-200/80 bg-paper-50/85 backdrop-blur-md">
      <div className="page-wrap flex h-16 items-center justify-between gap-4">
        <a href="#overview" className="flex items-center gap-3 text-left">
          <img
            src="/shikha-avatar.jpg"
            alt={shikhaProfile.name}
            className="h-8 w-8 rounded-full border border-paper-200 object-cover"
          />
          <span className="text-sm font-medium tracking-tight text-ink-950">
            {shikhaProfile.name}
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const active = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-ink-950 text-paper-50'
                    : 'text-ink-500 hover:bg-paper-100 hover:text-ink-950'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            className="btn-subtle hidden px-3 py-1.5 text-xs sm:inline-flex"
            title="Quick Jump (⌘K)"
          >
            <Search className="h-3.5 w-3.5 text-ink-400" />
            <span className="font-mono text-[11px] text-ink-500">⌘K</span>
          </button>

          <button type="button" onClick={onOpenDossier} className="btn-ink px-3.5 py-1.5 text-xs">
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="btn-subtle p-2 md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-paper-200 bg-paper-50 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-paper-100"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
