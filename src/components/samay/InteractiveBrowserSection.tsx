import { useState } from 'react'
import { shikhaProfile } from '@/data/profileData'
import {
  BrowserAboutPage,
  BrowserEducationPage,
  BrowserOpenSourcePage,
  BrowserStackPage,
  BrowserWorkLogPage,
} from './BrowserPages'

const TABS = [
  { id: 'about', title: 'about me', path: 'about', icon: '🙂' },
  { id: 'work', title: 'work experience', path: 'work-experience', icon: '🗂️' },
  { id: 'oss', title: 'open source', path: 'open-source', icon: '⚡' },
  { id: 'edu', title: 'education', path: 'education', icon: '🎓' },
  { id: 'stack', title: 'tech stack', path: 'stack', icon: '🧰' },
]

export function InteractiveBrowserSection({ onOpenResume }: { onOpenResume: () => void }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeTab = TABS[activeIndex]

  return (
    <section id="experience" className="browser-section paper-grain">
      <div className="about-head">
        <p className="section-label">02 / Background, Experience & Stack</p>
        <h2 className="about-title">
          <span className="about-title-line">
            <span className="about-title-text">a little more</span>
          </span>
          <span className="about-title-line about-title-line--accent">
            <span className="about-title-text">
              <span className="about-title-accent">
                about me.
                <svg viewBox="0 0 300 24" fill="none" className="about-title-scribble" aria-hidden="true">
                  <path
                    d="M4 16c48-12 96 6 144-2s96-10 148-2"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    pathLength={1}
                  />
                </svg>
              </span>
            </span>
          </span>
        </h2>

        <p className="about-note" aria-hidden="true">
          <svg viewBox="0 0 64 54" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="about-note-arrow">
            <path d="M6 10c14 22 30 32 50 30" />
            <path d="M44 30l12 10-12 10" />
          </svg>
          <span>pick a tab, any tab</span>
        </p>
      </div>

      <div className="browser-stage">
        <div className="browser-sticky">
          <div className="browser">
            <div className="browser-chrome">
              <div className="browser-tabs" role="tablist">
                <div className="browser-lights" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>

                <div className="browser-tabs-scroll">
                  <span className="tab-group-label">shikha</span>
                  <div className="tab-group">
                    {TABS.map((t, idx) => (
                      <button
                        key={t.id}
                        type="button"
                        role="tab"
                        aria-selected={activeIndex === idx}
                        onClick={() => setActiveIndex(idx)}
                        className={`tab tab--group${activeIndex === idx ? ' is-active' : ''}`}
                      >
                        <span className="tab-emoji" aria-hidden="true">{t.icon}</span>
                        <span className="tab-title">{t.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="browser-toolbar">
                <span className="browser-nav" aria-hidden="true">← → ↻</span>
                <div className="browser-url">
                  <span>🔒</span>
                  <span>
                    <b>shikhabhadoria.online</b>/{activeTab.path}
                  </span>
                </div>
                <div className="browser-avatar">
                  <img src="/shikha-avatar.jpg" alt={shikhaProfile.name} />
                </div>
              </div>
            </div>

            <div className="browser-viewport">
              <div className={`browser-page${activeIndex === 0 ? ' is-active' : ''}`}>
                <BrowserAboutPage onOpenResume={onOpenResume} />
              </div>
              <div className={`browser-page${activeIndex === 1 ? ' is-active' : ''}`}>
                <BrowserWorkLogPage onOpenResume={onOpenResume} />
              </div>
              <div className={`browser-page${activeIndex === 2 ? ' is-active' : ''}`}>
                <BrowserOpenSourcePage />
              </div>
              <div className={`browser-page${activeIndex === 3 ? ' is-active' : ''}`}>
                <BrowserEducationPage />
              </div>
              <div className={`browser-page${activeIndex === 4 ? ' is-active' : ''}`}>
                <BrowserStackPage />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
