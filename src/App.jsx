import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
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

/* Minimal crisp inline SVG icons (16px stroke-based) */
function Icon({ name, size = 16, className = '' }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: `ui-icon ${className}`.trim(),
    'aria-hidden': true,
  }
  switch (name) {
    case 'dashboard':
      return <svg {...props}><rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" /></svg>
    case 'apqp':
      return <svg {...props}><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg>
    case 'audit':
      return <svg {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" /></svg>
    case 'scar':
      return <svg {...props}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><line x1="12" y1="3" x2="12" y2="5" /><line x1="12" y1="19" x2="12" y2="21" /><line x1="3" y1="12" x2="5" y2="12" /><line x1="19" y1="12" x2="21" y2="12" /></svg>
    case 'data':
      return <svg {...props}><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>
    case 'users':
      return <svg {...props}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
    case 'globe':
      return <svg {...props}><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
    case 'award':
      return <svg {...props}><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" /></svg>
    case 'briefcase':
      return <svg {...props}><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
    case 'grad':
      return <svg {...props}><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>
    case 'mail':
      return <svg {...props}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
    case 'phone':
      return <svg {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
    case 'pin':
      return <svg {...props}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
    case 'file':
      return <svg {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
    case 'arrow-up-right':
      return <svg {...props}><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></svg>
    case 'sun':
      return <svg {...props}><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>
    case 'moon':
      return <svg {...props}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
    case 'user':
    default:
      return <svg {...props}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
  }
}

const getProjectMeta = (category = '') => {
  const c = category.toLowerCase()
  if (c.includes('dashboard')) return { icon: 'dashboard', theme: 'theme-teal' }
  if (c.includes('apqp')) return { icon: 'apqp', theme: 'theme-blue' }
  if (c.includes('audit')) return { icon: 'audit', theme: 'theme-emerald' }
  if (c.includes('8d') || c.includes('scar')) return { icon: 'scar', theme: 'theme-amber' }
  return { icon: 'data', theme: 'theme-indigo' }
}

const getSkillIcon = (group = '') => {
  const g = group.toLowerCase()
  if (g.includes('supplier') || g.includes('quality')) return 'audit'
  if (g.includes('problem')) return 'scar'
  if (g.includes('data') || g.includes('tool')) return 'data'
  if (g.includes('soft')) return 'users'
  if (g.includes('lang')) return 'globe'
  return 'apqp'
}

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
  const [activeProjId, setActiveProjId] = useState(projects[0]?.id || null)
  const [open, setOpen] = useState(null)
  const [openCert, setOpenCert] = useState(null)
  const [copied, setCopied] = useState(false)
  const [formState, setFormState] = useState('idle') // 'idle' | 'sending' | 'sent' | 'error'
  const [fallbackMailto, setFallbackMailto] = useState('')
  const [activeNav, setActiveNav] = useState('top')
  const [navScrolled, setNavScrolled] = useState(false)
  const [scrollHintHidden, setScrollHintHidden] = useState(false)
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
    } catch {
      return 'light'
    }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch { /* ignore */ }
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#060a09' : '#f8fafc')
  }, [theme])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  const navLinksRef = useRef(null)
  const navPillRef = useRef(null)
  const navItemRefs = useRef({})
  const progressRef = useRef(null)
  const heroRef = useRef(null)
  const watermarkRef = useRef(null)
  const heroTextRef = useRef(null)
  const heroVisualRef = useRef(null)
  const clickLockRef = useRef(false)
  const clickTimerRef = useRef(0)

  const cats = useMemo(() => [...new Set(projects.map((p) => p.category))], [])
  const list = useMemo(
    () => projects.filter((p) => filter === '__all' || p.category === filter),
    [filter]
  )

  // Ensure an active card is always selected when filter changes
  useEffect(() => {
    if (!list.some((p) => p.id === activeProjId)) {
      setActiveProjId(list[0]?.id || null)
    }
  }, [list, activeProjId])

  const showCerts = S.certifications && (certifications.length > 0 || show)
  const showRefs = S.references && (references?.items?.length > 0 || references?.note)
  const visibleSocials = (contact.socials || []).filter((s) => s.url || show)

  const navItems = useMemo(
    () =>
      [
        ['top', t.nav.home],
        S.about && ['about', t.nav.about],
        showCerts && ['certifications', t.nav.certifications],
        S.projects && ['projects', t.nav.projects],
        S.experience && ['experience', t.nav.experience],
        S.contact && ['contact', t.nav.contact],
      ].filter(Boolean),
    [S.about, showCerts, S.projects, S.experience, S.contact]
  )

  // Move sliding rounded pill to active nav link
  const moveNavPill = useCallback((id) => {
    const container = navLinksRef.current
    const pill = navPillRef.current
    const link = navItemRefs.current[id]
    if (!container || !pill || !link) return
    const cRect = container.getBoundingClientRect()
    const lRect = link.getBoundingClientRect()
    if (lRect.width === 0) return
    pill.style.width = `${lRect.width}px`
    pill.style.transform = `translateX(${lRect.left - cRect.left - 5}px)`
    pill.style.opacity = '1'
  }, [])

  useEffect(() => {
    moveNavPill(activeNav)
  }, [activeNav, moveNavPill])

  // Keep pill aligned on resize & web font load
  useEffect(() => {
    const sync = () => moveNavPill(activeNav)
    window.addEventListener('resize', sync)
    window.addEventListener('load', sync)
    let ro
    if (typeof ResizeObserver !== 'undefined' && navLinksRef.current) {
      ro = new ResizeObserver(sync)
      ro.observe(navLinksRef.current)
      Object.values(navItemRefs.current).forEach((el) => el && ro.observe(el))
    }
    if (document.fonts?.ready) {
      document.fonts.ready.then(sync)
    }
    return () => {
      window.removeEventListener('resize', sync)
      window.removeEventListener('load', sync)
      ro?.disconnect()
    }
  }, [activeNav, moveNavPill])

  // Scroll Spy + Scroll Progress + Header + Hero Parallax
  useEffect(() => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let ticking = false

    const update = () => {
      const y = window.scrollY
      const docH = document.documentElement.scrollHeight - window.innerHeight
      const progress = docH > 0 ? Math.min(y / docH, 1) : 0

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`
      }

      setNavScrolled(y > 20)
      setScrollHintHidden(y > 70)

      // Smooth bidirectional Hero parallax
      if (!reduceMotion && y < window.innerHeight * 1.25) {
        const ratio = Math.min(y / window.innerHeight, 1)
        if (watermarkRef.current) {
          watermarkRef.current.style.transform = `translate(-50%, calc(-50% + ${y * 0.2}px)) scale(${1 + ratio * 0.04})`
        }
        if (heroTextRef.current) {
          heroTextRef.current.style.transform = `translateY(${y * 0.05}px)`
          heroTextRef.current.style.opacity = `${Math.max(1 - ratio * 0.45, 0.45)}`
        }
      }

      // Scroll Spy
      if (!clickLockRef.current) {
        const probe = y + window.innerHeight * 0.34
        let current = navItems[0]?.[0] || 'top'
        for (const [id] of navItems) {
          const el = document.getElementById(id)
          if (el && probe >= el.offsetTop) {
            current = id
          }
        }
        if (y + window.innerHeight >= document.documentElement.scrollHeight - 40) {
          current = navItems[navItems.length - 1]?.[0] || current
        }
        setActiveNav(current)
      }

      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      clearTimeout(clickTimerRef.current)
    }
  }, [navItems])

  // Bidirectional Scroll Reveal (Scroll Up & Scroll Down)
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'))
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            el.classList.remove('above-view')
          } else {
            el.classList.remove('is-visible')
            if (entry.boundingClientRect.top < 0) {
              el.classList.add('above-view')
            } else {
              el.classList.remove('above-view')
            }
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [filter])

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

  const handleNavClick = (id) => {
    setMenuOpen(false)
    setActiveNav(id)
    clickLockRef.current = true
    clearTimeout(clickTimerRef.current)
    clickTimerRef.current = setTimeout(() => {
      clickLockRef.current = false
    }, 750)
  }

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
    const honey = String(data.get('_honey') || '').trim()
    if (honey) {
      form.reset()
      setFormState('sent')
      return
    }

    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    setFallbackMailto(`mailto:${contact.email}?subject=${subject}&body=${body}`)
    setFormState('sending')

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(contact.email)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio Inquiry from ${name || 'Visitor'}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const payload = await res.json().catch(() => null)
      if (res.ok && (payload?.success === 'true' || payload?.success === true)) {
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

  const heroCoreSkills = useMemo(
    () => skills.flatMap((g) => g.items).slice(0, 6),
    []
  )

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
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <a className="skip" href="#main">Skip to content</a>

      <nav className={`nav ${navScrolled ? 'nav-scrolled' : ''}`}>
        <a href="#top" className="brand" onClick={() => handleNavClick('top')}>
          {profile.name}<span className="brand-dot">.</span>
        </a>

        <div className="nav-right">
          <div className={`nav-links ${menuOpen ? 'open' : ''}`} ref={navLinksRef}>
            <span className="nav-pill" ref={navPillRef} aria-hidden="true" />
            {navItems.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                ref={(el) => { navItemRefs.current[id] = el }}
                className={activeNav === id ? 'active' : ''}
                onClick={() => handleNavClick(id)}
              >
                {label}
              </a>
            ))}
          </div>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={15} />
          </button>

          {contact.cvUrl && (
            <a className="nav-cv-btn" href={contact.cvUrl} target="_blank" rel="noreferrer" download>
              <Icon name="arrow-up-right" size={13} />
              <span>{t.downloadCv}</span>
            </a>
          )}

          <button
            className={`burger ${menuOpen ? 'open' : ''}`}
            aria-label={t.menu}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className="hero-band" id="top" ref={heroRef}>
        <div className="hero-ambient" aria-hidden="true">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="hero-grid-bg" />
        </div>
        <div className="hero-watermark" ref={watermarkRef} aria-hidden="true">PORTFOLIO</div>

        <header className="hero">
          <div className="hero-text" ref={heroTextRef}>
            <div className="hero-badges hero-enter">
              {profile.highlights?.[0] && (
                <span className="pill hero-pill">
                  <span className="pill-star" aria-hidden="true">★</span>
                  {profile.highlights[0].value} {profile.highlights[0].label}
                </span>
              )}
              <span className="pill hero-pill">
                <Icon name="audit" size={13} />
                Supplier Quality · APQP · PPAP · 8D
              </span>
            </div>

            <h1 className="hero-enter" style={{ '--delay': '80ms' }}>
              <span className="hero-hello">{t.hello}</span>
              <em>{profile.name}</em>
            </h1>
            <h2 className="hero-enter" style={{ '--delay': '140ms' }}>
              <Field value={profile.title} label="title" />
            </h2>
            <Field as="p" className="hero-enter" value={profile.tagline} label="tagline" />

            <div className="hero-cta hero-enter" style={{ '--delay': '220ms' }}>
              <CvButton className="btn hero-btn-primary" />
              {S.contact && <a className="btn ghost hero-btn-ghost" href="#contact">{t.contactMe}</a>}
              {S.projects && <a className="link hero-link" href="#projects">{t.viewProjects} →</a>}
            </div>

            {heroCoreSkills.length > 0 && (
              <div className="hero-skill-tags hero-enter" style={{ '--delay': '280ms' }}>
                {heroCoreSkills.map((item) => (
                  <span key={item} className="hero-skill-tag">
                    <span className="hero-skill-dot" aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="hero-portrait-col" ref={heroVisualRef}>
            <div className="hero-portrait-glow" aria-hidden="true" />
            <div className="hero-portrait-frame">
              {profile.avatar ? (
                <img
                  src="./images/avatar-cutout.png"
                  onError={(e) => { e.currentTarget.src = profile.avatar }}
                  alt={profile.name}
                  className="hero-portrait-img"
                />
              ) : (
                <span className="hero-portrait-initials">{initials}</span>
              )}
            </div>
            <div className="hero-role-overlay" aria-hidden="true">
              <span className="hero-role-sub">SUPPLIER QUALITY</span>
              <span className="hero-role-main">ENGINEER</span>
            </div>
          </div>
        </header>

        <a
          href="#about"
          className={`scroll-indicator ${scrollHintHidden ? 'hidden' : ''}`}
          aria-label="Scroll down"
          onClick={() => handleNavClick('about')}
        >
          <span className="mouse-icon">
            <span className="mouse-wheel" />
          </span>
          <span className="scroll-text">SCROLL DOWN</span>
        </a>
      </div>

      <main id="main">
        {S.about && (
          <section id="about" className="section">
            <h3 className="title reveal">
              <span className="title-icon"><Icon name="user" size={18} /></span>
              {t.aboutTitle}
            </h3>
            <div className="about-wrap reveal">
              <div className="avatar">
                {profile.avatar ? <img src={profile.avatar} alt={profile.name} /> : <span>{initials}</span>}
              </div>
              <Field as="p" className="about" value={profile.about} label="about" />
            </div>
            {profile.highlights?.length > 0 && (
              <div className="stats">
                {profile.highlights.map((s, i) => (
                  <div key={i} className="reveal" style={{ '--stagger': i }}>
                    <Tilt className="card stat">
                      <b>{s.value}</b>
                      <span>{s.label}</span>
                    </Tilt>
                  </div>
                ))}
              </div>
            )}
            {S.skills && (
              <div className="skills">
                {skills.map((g, i) => (
                  <div key={i} className="reveal" style={{ '--stagger': i % 3 }}>
                    <Tilt className="card">
                      <h4 className="skill-group-title">
                        <span className="mini-icon"><Icon name={getSkillIcon(g.group)} size={15} /></span>
                        {g.group}
                      </h4>
                      <div className="tags">
                        {g.items.map((it, j) => <span key={j}>{it}</span>)}
                      </div>
                    </Tilt>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {showCerts && (
          <section id="certifications" className="section">
            <h3 className="title reveal">
              <span className="title-icon"><Icon name="award" size={18} /></span>
              {t.certTitle}
            </h3>
            {certifications.length === 0 ? (
              <Field as="p" value={null} label={t.certTitle} />
            ) : (
              <div className="card table-card reveal">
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
            <h3 className="title reveal">
              <span className="title-icon"><Icon name="dashboard" size={18} /></span>
              {t.projectsTitle}
            </h3>

            <div className="filters reveal">
              <button className={filter === '__all' ? 'on' : ''} onClick={() => setFilter('__all')}>
                {t.all} ({projects.length})
              </button>
              {cats.map((c) => {
                const { icon } = getProjectMeta(c)
                return (
                  <button key={c} className={c === filter ? 'on' : ''} onClick={() => setFilter(c)}>
                    <Icon name={icon} size={13} />
                    <span>{c}</span>
                  </button>
                )
              })}
            </div>

            {/* Compact Expanding Horizontal Accordion Gallery */}
            <div className="proj-accordion reveal" role="list">
              {list.map((p, idx) => {
                const isActive = p.id === activeProjId
                const { icon, theme } = getProjectMeta(p.category)
                const num = String(idx + 1).padStart(2, '0')
                return (
                  <article
                    key={p.id}
                    role="listitem"
                    className={`proj-panel ${theme} ${isActive ? 'is-active' : ''}`}
                    onClick={() => {
                      if (!isActive) setActiveProjId(p.id)
                    }}
                    onMouseEnter={() => {
                      if (window.matchMedia?.('(hover: hover)').matches) {
                        setActiveProjId(p.id)
                      }
                    }}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        if (isActive) setOpen(p)
                        else setActiveProjId(p.id)
                      }
                    }}
                  >
                    {/* Visual Backdrop (Live dashboard iframe preview or clean themed surface) */}
                    <div className="proj-panel-bg" aria-hidden="true">
                      {p.image ? (
                        <img src={p.image} alt="" className="proj-bg-img" />
                      ) : p.demoUrl ? (
                        <iframe
                          className="proj-bg-iframe"
                          src={p.demoUrl}
                          title={p.title}
                          loading="lazy"
                          tabIndex={-1}
                        />
                      ) : (
                        <div className="proj-bg-pattern">
                          <Icon name={icon} size={130} className="proj-bg-watermark" />
                        </div>
                      )}
                      <div className="proj-panel-scrim" />
                    </div>

                    {/* Collapsed Vertical Strip Content */}
                    <div className="proj-strip-meta">
                      <span className="proj-strip-icon">
                        <Icon name={icon} size={16} />
                      </span>
                      <span className="proj-strip-title">{p.title}</span>
                      <span className="proj-strip-num">{num}</span>
                    </div>

                    {/* Expanded Card Content */}
                    <div className="proj-panel-content">
                      <div className="proj-panel-top">
                        <span className="proj-cat-badge">
                          <Icon name={icon} size={13} />
                          <span>{p.category}</span>
                        </span>
                        <span className="proj-panel-num">{num}</span>
                      </div>

                      <div className="proj-panel-bottom">
                        <h4>{p.title}</h4>
                        <p className="proj-panel-desc">{p.context}</p>

                        <div className="proj-panel-tags">
                          {p.tools.map((x) => <span key={x}>{x}</span>)}
                        </div>

                        <div className="proj-panel-footer">
                          {(!isEmpty(p.result) || show) && (
                            <span className="proj-panel-result">
                              <span className="result-dot" aria-hidden="true" />
                              <Field value={p.result} label={t.result} />
                            </span>
                          )}
                          <button
                            type="button"
                            className="proj-open-btn"
                            onClick={(e) => {
                              e.stopPropagation()
                              setOpen(p)
                            }}
                          >
                            <span>{p.demoUrl ? t.liveDemo : t.details}</span>
                            <Icon name="arrow-up-right" size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        )}

        {S.experience && (
          <section id="experience" className="section">
            <h3 className="title reveal">
              <span className="title-icon"><Icon name="briefcase" size={18} /></span>
              {t.experienceTitle}
            </h3>
            <div className="timeline">
              {experience.map((e, i) => (
                <div key={e.place} className="tl-item reveal" style={{ '--stagger': i }}>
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
              <div className="reveal">
                <h3 className="title">
                  <span className="title-icon"><Icon name="grad" size={18} /></span>
                  {t.educationTitle}
                </h3>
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
              <div className="reveal" style={{ '--stagger': 1 }}>
                <h3 className="title">
                  <span className="title-icon"><Icon name="users" size={18} /></span>
                  {t.referencesTitle}
                </h3>
                {references.items?.length > 0 ? (
                  references.items.map((r, i) => (
                    <Tilt key={i} className="card">
                      <h4>{r.name}</h4>
                      {r.role && <div className="muted">{r.role}</div>}
                      {r.company && <small className="muted">{r.company}</small>}
                      {r.phone && (
                        <div className="tags" style={{ marginTop: '12px' }}>
                          <a href={`tel:${r.phone}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'inherit', textDecoration: 'none' }}>
                            <Icon name="phone" size={13} />
                            <span>{t.phone}: {r.phone}</span>
                          </a>
                        </div>
                      )}
                    </Tilt>
                  ))
                ) : (
                  <div className="card">
                    <p className="muted">{references.note}</p>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {S.contact && (
          <section id="contact" className="section">
            <h3 className="title reveal">
              <span className="title-icon"><Icon name="mail" size={18} /></span>
              {t.contactTitle}
            </h3>
            <div className="contact">
              <form
                className="card reveal"
                name="contact"
                method="POST"
                onSubmit={handleContactSubmit}
              >
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  style={{ display: 'none' }}
                  aria-hidden="true"
                />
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
                    <a href={fallbackMailto || `mailto:${contact.email}`}>{contact.email}</a>
                  </p>
                )}
              </form>
              <div className="card contact-info reveal" style={{ '--stagger': 1 }}>
                <h4 className="info-label"><Icon name="mail" size={14} /> Email</h4>
                <button type="button" className="btn ghost email" onClick={copy} title={t.copyHint}>
                  <span>{contact.email}</span>
                  <span className="copy-badge">{copied ? t.copied : t.copyBtn}</span>
                </button>
                <h4 className="info-label"><Icon name="phone" size={14} /> {t.phone}</h4>
                {contact.phone ? (
                  <a className="link" href={`tel:${contact.phone}`}>{contact.phone}</a>
                ) : (
                  <Field value={null} label={t.phone} />
                )}
                <h4 className="info-label"><Icon name="pin" size={14} /> {t.location}</h4>
                <Field as="div" className="muted" value={profile.location} label={t.location} />
                <h4 className="info-label"><Icon name="file" size={14} /> CV</h4>
                <CvButton className="btn small" />
                {visibleSocials.length > 0 && (
                  <>
                    <h4 className="info-label"><Icon name="globe" size={14} /> {t.socials}</h4>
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
