import { shikhaProfile } from '@/data/profileData'

export function OutroAndSummitFooter({ onOpenResume }: { onOpenResume: () => void }) {
  return (
    <>
      <section className="outro outro--static paper-grain" aria-label="Sign-off">
        <p className="outro-line">that's all from my side.</p>
        <p className="outro-line">
          let's build something <em className="outro-accent">reliable.</em>
        </p>
      </section>

      <footer className="footer" id="contact">
        <div className="footer-ridge" aria-hidden="true">
          <svg viewBox="0 0 1440 360" preserveAspectRatio="none" className="footer-ridge-svg">
            <path
              className="footer-ridge-line"
              d="M0 352l150-12 150-22 130-30 130-52 60-40 40-46 32-54 20-38 12-20 18 36 24 54 34 62 40 50 60 36 80 20 80-26 60-46 60 38 80 38 80 26 100 18"
            />
            <path className="footer-ridge-zone" d="M392 70H1064" />
          </svg>
          <span className="footer-summit" />
          <span className="footer-summit-label">
            50+ PRs <span aria-hidden="true">·</span> Apache & Python
          </span>
          <span className="footer-zone-label">production backends & applied AI</span>
        </div>

        <div className="footer-body paper-grain">
          <div className="footer-inner">
            <div className="footer-say">
              <h2 className="footer-title">
                let’s build, <em>together.</em>
              </h2>
              <p className="footer-note">
                Architecting transactional REST APIs, structured AI ingestion pipelines, and contributing upstream across Apache NuttX, Apache Beam, Python Holidays, and SageMath.
              </p>
              <span className="footer-hand">open to software engineering roles ↗</span>
            </div>

            <div className="footer-reach">
              <a
                className="footer-resume"
                href={shikhaProfile.cvPdfUrl}
                onClick={(e) => {
                  e.preventDefault()
                  onOpenResume()
                }}
              >
                <span>resume</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a className="footer-email" href={`mailto:${shikhaProfile.email}`}>
                {shikhaProfile.email}
              </a>
              <ul className="footer-socials">
                <li>
                  <a href={shikhaProfile.githubUrl} target="_blank" rel="noopener noreferrer">
                    GitHub (@{shikhaProfile.githubHandle})
                  </a>
                </li>
                <li>
                  <a href={shikhaProfile.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    LinkedIn (in/{shikhaProfile.linkedinHandle})
                  </a>
                </li>
                <li>
                  <a href={`tel:${shikhaProfile.phone.replace(/\s+/g, '')}`}>
                    {shikhaProfile.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-colophon">
            <span>© {new Date().getFullYear()} Shikha Bhadoria · India</span>
            <p>
              VR headset model:{' '}
              <a href="https://sketchfab.com/3d-models/lowpoly-vr-glasses-c37e201c0f4a49deb2415b4949e011e7" target="_blank" rel="noopener noreferrer">
                “Lowpoly VR glasses”
              </a>{' '}
              by taigo (CC BY 4.0).
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
