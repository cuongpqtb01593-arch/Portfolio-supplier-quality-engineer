import React, { useEffect, useMemo, useRef, useState } from 'react'
import HeroVisual from './HeroVisual.jsx'
import {
  settings,
  profile,
  contact,
  skills,
  certifications,
  projects,
  experience,
  education,
  references,
} from './data/portfolio.js'
import { ui as t } from './data/ui.js'

const isEmpty = (v) =>
  v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0)

function Tilt({ children, className = '', as: Tag = 'div', ...rest }) {
  const rectRef = useRef(null)
  const rafRef = useRef(0)

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
  }, [])

  const isDisabled = () =>
    window.matchMedia?.('(hover: none)').matches ||
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  const onEnter = (e) => {
    if (isDisabled()) return
    rectRef.current = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.transition = 'none'
  }

  const onMove = (e) => {
    if (isDisabled()) return
    const el = e.currentTarget
    const r = rectRef.current || (rectRef.current = el.getBoundingClientRect())
    const clientX = e.clientX
    const clientY = e.clientY
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      const x = (clientX - r.left) / r.width - 0.5
      const y = (clientY - r.top) / r.height - 0.5
      el.style.transform = `perspective(800px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-3px)`
      rafRef.current = 0
    })
  }

  const onLeave = (e) => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
    rectRef.current = null
    e.currentTarget.style.transition = 'transform .25s ease-out'
    e.currentTarget.style.transform = ''
  }

  return (
    <Tag
      className={`tilt ${className}`}
      onMouseEnter={onEnter}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export default function App() {
  const show = settings.showPlaceholders
  const S = settings.sections

  const Field = ({ value, label, as: Tag = 'span', className = '' }) => {
    if (!isEmpty(value)) return <Tag className={className}>{value}</Tag>
    return show ? <Tag className={`ph ${className}`}>[{t.missing}: {label}]</Tag> : null
  }

  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('__all')
  const [open, setOpen] = useState(null)
  const [openCert, setOpenCert] = useState(null)
  const [copied, setCopied] = useState(false)
  const [formState, setFormState] = useState('idle') // 'idle' | 'sending' | 'sent' | 'error'

  const cats = useMemo(() => [...new Set(projects.map((p) => p.category))], [])
  const list = projects.filter((p) => filter === '__all' || p.category === filter)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(null)
        setOpenCert(null)
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open || openCert ? 'hidden' : ''
  }, [open, openCert])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = contact.email
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      try { document.execCommand('copy') } catch { /* ignore */ }
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setFormState('sending')
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
      })
      if (res.ok) {
        form.reset()
        setFormState('sent')
        return
      }
      setFormState('error')
    } catch {
      setFormState('error')
    }
  }

  const initials = profile.name
    .split(' ')
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0])
    .join('')

  const showCerts = S.certifications && (certifications.length > 0 || show)
  const showRefs = S.references && references?.note
  const visibleSocials = (contact.socials || []).filter((s) => s.url || show)

  const navItems = [
    S.about && ['#about', t.nav.about],
    showCerts && ['#certifications', t.nav.certifications],
    S.projects && ['#projects', t.nav.projects],
    S.experience && ['#experience', t.nav.experience],
    S.contact && ['#contact', t.nav.contact],
  ].filter(Boolean)

  const CvButton = ({ className = 'btn' }) =>
    contact.cvUrl ? (
      <a className={className} href={contact.cvUrl} target="_blank" rel="noreferrer" download>
        {t.downloadCv}
      </a>
    ) : show ? (
      <span className={`${className} disabled`} aria-disabled="true">
        {t.cvUpdating}
      </span>
    ) : null

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <nav className="nav">
        <a href="#top" className="brand">{profile.name}</a>
        <div className="nav-right">
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {navItems.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </div>
          <button
            className="burger"
            aria-label={t.menu}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="hero-text">
          <span className="pill">Supplier Quality · APQP · PPAP · 8D</span>
          <h1>{t.hello} <em>{profile.name}</em></h1>
          <h2><Field value={profile.title} label="title" /></h2>
          <Field as="p" value={profile.tagline} label="tagline" />
          <div className="hero-cta">
            <CvButton />
            {S.contact && <a className="btn ghost" href="#contact">{t.contactMe}</a>}
            {S.projects && <a className="link" href="#projects">{t.viewProjects} →</a>}
          </div>
        </div>
        <div className="hero-3d">
          <HeroVisual enabled={settings.enable3D} label={t.fallback3d} />
        </div>
      </header>

      <main id="main">
        {S.about && (
          <section id="about" className="section">
            <h3 className="title">{t.aboutTitle}</h3>
            <div className="about-wrap">
              <div className="avatar">
                {profile.avatar ? <img src={profile.avatar} alt={profile.name} /> : <span>{initials}</span>}
              </div>
              <Field as="p" className="about" value={profile.about} label="about" />
            </div>
            {profile.highlights?.length > 0 && (
              <div className="stats">
                {profile.highlights.map((s, i) => (
                  <Tilt key={i} className="card stat">
                    <b>{s.value}</b>
                    <span>{s.label}</span>
                  </Tilt>
                ))}
              </div>
            )}
            {S.skills && (
              <div className="skills">
                {skills.map((g, i) => (
                  <Tilt key={i} className="card">
                    <h4>{g.group}</h4>
                    <div className="tags">
                      {g.items.map((it, j) => <span key={j}>{it}</span>)}
                    </div>
                  </Tilt>
                ))}
              </div>
            )}
          </section>
        )}

        {showCerts && (
          <section id="certifications" className="section">
            <h3 className="title">{t.certTitle}</h3>
            {certifications.length === 0 ? (
              <Field as="p" value={null} label={t.certTitle} />
            ) : (
              <div className="card table-card">
                <table className="cert-table">
                  <thead>
                    <tr>{t.certCols.map((c) => <th key={c}>{c}</th>)}</tr>
                  </thead>
                  <tbody>
                    {certifications.map((c) => (
                      <tr key={c.name}>
                        <td data-label={t.certCols[0]}>
                          <strong>{c.name}</strong>
                          {c.credentialId && <div className="cert-id">{c.credentialId}</div>}
                        </td>
                        <td data-label={t.certCols[1]}>
                          {!isEmpty(c.issuer) || show ? (
                            <Field value={c.issuer} label={t.certCols[1]} />
                          ) : (
                            <span className="muted">—</span>
                          )}
                        </td>
                        <td data-label={t.certCols[2]}>
                          {!isEmpty(c.year) || show ? (
                            <Field value={c.year} label={t.certCols[2]} />
                          ) : (
                            <span className="muted">—</span>
                          )}
                        </td>
                        <td data-label={t.certCols[3]}>
                          {c.image ? (
                            <button
                              type="button"
                              className="cert-thumb-btn"
                              onClick={() => setOpenCert(c)}
                              aria-label={`${t.viewCert}: ${c.name}`}
                            >
                              <img
                                className="cert-thumb"
                                src={c.image}
                                alt={`${c.name} certificate from ${c.issuer || 'issuer'}`}
                                loading="lazy"
                              />
                              <span className="link">{t.viewCert}</span>
                            </button>
                          ) : c.url ? (
                            <a className="link" href={c.url} target="_blank" rel="noreferrer">
                              {t.verify}
                            </a>
                          ) : show ? (
                            <Field value={null} label="certificate" />
                          ) : (
                            <span className="muted">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {S.projects && (
          <section id="projects" className="section">
            <h3 className="title">{t.projectsTitle}</h3>
            <div className="filters">
              <button className={filter === '__all' ? 'on' : ''} onClick={() => setFilter('__all')}>
                {t.all}
              </button>
              {cats.map((c) => (
                <button key={c} className={c === filter ? 'on' : ''} onClick={() => setFilter(c)}>
                  {c}
                </button>
              ))}
            </div>
            <div className="grid">
              {list.map((p) => (
                <Tilt key={p.id} as="button" className="card project" onClick={() => setOpen(p)}>
                  {(p.image || p.demoUrl || show) && (
                    <div className={`thumb ${p.demoUrl ? 'thumb-demo' : ''}`}>
                      {p.image ? (
                        <img src={p.image} alt={p.title} />
                      ) : p.demoUrl ? (
                        <iframe
                          className="thumb-preview"
                          src={p.demoUrl}
                          title={p.title}
                          loading="lazy"
                          tabIndex={-1}
                          aria-hidden="true"
                        />
                      ) : (
                        show && <span className="ph">[{t.missing}: image]</span>
                      )}
                    </div>
                  )}
                  <small>{p.category}</small>
                  <h4>{p.title}</h4>
                  <p className="muted">{p.context}</p>
                  <div className="tags small">
                    {p.tools.map((x) => <span key={x}>{x}</span>)}
                  </div>
                  {(!isEmpty(p.result) || show) && (
                    <div className="project-result">
                      <b>{t.result}: </b>
                      <Field value={p.result} label={t.result} />
                    </div>
                  )}
                  <span className="link">{p.demoUrl ? t.liveDemo : t.details} →</span>
                </Tilt>
              ))}
            </div>
          </section>
        )}

        {S.experience && (
          <section id="experience" className="section">
            <h3 className="title">{t.experienceTitle}</h3>
            <div className="timeline">
              {experience.map((e) => (
                <div key={e.place} className="tl-item">
                  <span className="dot" />
                  <small>{e.period}</small>
                  <h4>{e.role}</h4>
                  <div className="place">{e.place}</div>
                  <ul>
                    {e.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {(S.education || showRefs) && (
          <section id="education" className="section two-col">
            {S.education && (
              <div>
                <h3 className="title">{t.educationTitle}</h3>
                {education.map((ed, i) => (
                  <Tilt key={i} className="card">
                    <h4>{ed.school}</h4>
                    <Field as="div" className="muted" value={ed.major} label="major" />
                    <Field as="small" className="muted" value={ed.period} label="period" />
                    <div className="tags">
                      {ed.details.map((d, j) => <span key={j}>{d}</span>)}
                    </div>
                  </Tilt>
                ))}
              </div>
            )}
            {showRefs && (
              <div>
                <h3 className="title">{t.referencesTitle}</h3>
                <div className="card">
                  <p className="muted">{references.note}</p>
                </div>
              </div>
            )}
          </section>
        )}

        {S.contact && (
          <section id="contact" className="section">
            <h3 className="title">{t.contactTitle}</h3>
            <div className="contact">
              <form
                className="card"
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleContactSubmit}
              >
                <input type="hidden" name="form-name" value="contact" />
                <p hidden>
                  <label>
                    Don&apos;t fill this out: <input name="bot-field" />
                  </label>
                </p>
                <input name="name" placeholder={t.formName} aria-label={t.formName} required />
                <input name="email" type="email" placeholder={t.formEmail} aria-label={t.formEmail} required />
                <textarea name="message" rows="4" placeholder={t.formMsg} aria-label={t.formMsg} required />
                <button className="btn" type="submit" disabled={formState === 'sending'}>
                  {formState === 'sending' ? t.sending : t.send}
                </button>
                {formState === 'sent' && <p className="form-ok" role="status">{t.sent}</p>}
                {formState === 'error' && (
                  <p className="form-err" role="alert">
                    {t.formError}{' '}
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </p>
                )}
              </form>
              <div className="card contact-info">
                <h4>Email</h4>
                <button type="button" className="btn ghost email" onClick={copy} title={t.copyHint}>
                  <span>{contact.email}</span>
                  <span className="copy-badge">{copied ? t.copied : t.copyBtn}</span>
                </button>
                <h4>{t.phone}</h4>
                {contact.phone ? (
                  <a className="link" href={`tel:${contact.phone}`}>{contact.phone}</a>
                ) : (
                  <Field value={null} label={t.phone} />
                )}
                <h4>{t.location}</h4>
                <Field as="div" className="muted" value={profile.location} label={t.location} />
                <h4>CV</h4>
                <CvButton className="btn small" />
                {visibleSocials.length > 0 && (
                  <>
                    <h4>{t.socials}</h4>
                    <div className="tags">
                      {visibleSocials.map((s) =>
                        s.url ? (
                          <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
                        ) : (
                          <span key={s.label} className="ph">{s.label}: [{t.missing}]</span>
                        )
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">© {new Date().getFullYear()} {profile.name}</footer>

      {open && (
        <div
          className="modal"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
        >
          <div className={`card modal-box ${open.demoUrl ? 'modal-box-wide' : ''}`} onClick={(e) => e.stopPropagation()}>
            <button className="modal-x" onClick={() => setOpen(null)} aria-label={t.close}>×</button>
            <small>{open.category}</small>
            <h3>{open.title}</h3>
            <div className="muted">{open.company}</div>
            {open.demoUrl && (
              <div className="demo-frame-wrap">
                <iframe className="demo-frame" src={open.demoUrl} title={open.title} />
              </div>
            )}
            {open.image && <img className="modal-img" src={open.image} alt={open.title} />}
            <div className="qa-steps">
              <div className="qa-step">
                <span className="qa-num">1</span>
                <h5>{t.context}</h5>
                <Field as="p" value={open.context} label={t.context} />
              </div>
              <div className="qa-step">
                <span className="qa-num">2</span>
                <h5>{t.process}</h5>
                {isEmpty(open.process) ? (
                  <Field as="p" value={null} label={t.process} />
                ) : (
                  <ul>{open.process.map((x) => <li key={x}>{x}</li>)}</ul>
                )}
              </div>
              {(!isEmpty(open.result) || show) && (
                <div className="qa-step">
                  <span className="qa-num">3</span>
                  <h5>{t.result}</h5>
                  <Field as="p" value={open.result} label={t.result} />
                </div>
              )}
            </div>
            <div className="tags small">
              {open.tools.map((x) => <span key={x}>{x}</span>)}
            </div>
            <div className="modal-actions">
              {open.demoUrl && (
                <a className="btn" href={open.demoUrl} target="_blank" rel="noreferrer">
                  {t.openNewTab} ↗
                </a>
              )}
              <button className={`btn ${open.demoUrl ? 'ghost' : ''}`} onClick={() => setOpen(null)}>
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {openCert && (
        <div
          className="modal"
          onClick={() => setOpenCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={openCert.name}
        >
          <div className="card modal-box cert-modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-x" onClick={() => setOpenCert(null)} aria-label={t.close}>×</button>
            <small>{openCert.issuer}{openCert.year ? ` · ${openCert.year}` : ''}</small>
            <h3>{openCert.name}</h3>
            {openCert.credentialId && <div className="muted">{openCert.credentialId}</div>}
            <img
              className="modal-img cert-modal-img"
              src={openCert.image}
              alt={`${openCert.name} certificate`}
            />
            <div className="modal-actions">
              <a className="btn ghost small" href={openCert.image} target="_blank" rel="noreferrer">
                {t.openFullImage} ↗
              </a>
              <button className="btn small" onClick={() => setOpenCert(null)}>{t.close}</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
