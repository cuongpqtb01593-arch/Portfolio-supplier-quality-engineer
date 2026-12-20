import React, { Component, Suspense, lazy, useEffect, useRef, useState } from 'react'

const Hero3D = lazy(() => import('./Hero3D.jsx'))

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch {
    return false
  }
}

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(err) {
    console.warn('[Hero3D] 3D bị tắt, dùng hình tĩnh:', err?.message)
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

// Hình minh họa tĩnh (SVG) — hiện khi 3D đang tải, lỗi, hoặc máy không hỗ trợ WebGL
export function StaticIllustration({ label }) {
  return (
    <div className="static-visual" role="img" aria-label={label}>
      <svg viewBox="0 0 400 360" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <defs>
          <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#785a3c" floodOpacity="0.15" />
          </filter>
        </defs>
        <g filter="url(#soft)">
          <rect x="110" y="40" width="180" height="230" rx="22" fill="#fbf7f1" />
          <rect x="165" y="55" width="70" height="16" rx="8" fill="#5b8cc4" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(0 ${i * 55})`}>
              <rect x="130" y="95" width="32" height="32" rx="9" fill={i < 2 ? '#a8d5ba' : '#f7d08a'} />
              <rect x="175" y="99" width="95" height="10" rx="5" fill="#d9d3cb" />
              <rect x="175" y="115" width="60" height="9" rx="4.5" fill="#d9d3cb" />
            </g>
          ))}
          <circle cx="80" cy="80" r="38" fill="#d9d3cb" />
          <circle cx="80" cy="80" r="13" fill="#fbf7f1" />
          <circle cx="305" cy="65" r="32" fill="#a8d5ba" />
          <path d="M291 66 l10 10 l18 -20" stroke="#fff" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <g transform="rotate(-35 300 235)">
            <circle cx="300" cy="225" r="34" fill="#9cc5e8" fillOpacity="0.45" stroke="#5b8cc4" strokeWidth="10" />
            <rect x="292" y="262" width="16" height="55" rx="8" fill="#f4b6a6" />
          </g>
          <rect x="45" y="255" width="62" height="40" rx="12" fill="#f4b6a6" />
        </g>
        <ellipse cx="200" cy="335" rx="150" ry="12" fill="#785a3c" opacity="0.08" />
      </svg>
    </div>
  )
}

export default function HeroVisual({ enabled, label }) {
  const wrapRef = useRef(null)
  const [mode, setMode] = useState('static') // 'static' | '3d'
  const [reduceMotion, setReduceMotion] = useState(false)
  const [inView, setInView] = useState(true)
  const [tabVisible, setTabVisible] = useState(true)

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    setReduceMotion(!!mq?.matches)
    const onChange = (e) => setReduceMotion(!!e.matches)
    mq?.addEventListener?.('change', onChange)
    if (enabled && hasWebGL()) setMode('3d')
    return () => mq?.removeEventListener?.('change', onChange)
  }, [enabled])

  // Tạm dừng render 3D khi cuộn khuất màn hình hoặc chuyển tab để không tốn GPU
  useEffect(() => {
    const el = wrapRef.current
    let io
    if (el && typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { rootMargin: '80px 0px' }
      )
      io.observe(el)
    }
    const onVis = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      io?.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  const fallback = <StaticIllustration label={label} />
  const paused = !inView || !tabVisible

  return (
    <div ref={wrapRef} className="hero-3d-wrap">
      {mode !== '3d' ? (
        fallback
      ) : (
        <ErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Hero3D reduceMotion={reduceMotion} paused={paused} />
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  )
}
