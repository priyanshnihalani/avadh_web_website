import { useEffect, useRef, useState } from 'react'

function CountUp({ target, decimals = 0, suffix = '', duration = 1400, active }) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setValue(target)
      return
    }

    let rafId = 0
    const startTime = performance.now()

    const tick = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease-out cubic for a crisp deceleration at the end
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(target * eased)

      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setValue(target)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [active, target, duration])

  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value)

  return (
    <span className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  )
}

const STATS = [
  {
    target: 300,
    decimals: 0,
    suffix: '+',
    label: 'Projects Delivered',
    icon: (
      <svg
        className="w-9 h-9 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-110"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M27.5 11.5C23 11.5 18 14.5 15 19.5L20.5 25C25.5 22 28.5 17 28.5 12.5L27.5 11.5Z"
          stroke="#23438E"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M15 19.5L11 19L14.5 15.5M20.5 25L21 29L24.5 25.5"
          stroke="#23438E"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="23" cy="17" r="1.8" stroke="#23438E" strokeWidth="1.5" />
        <path
          d="M12.5 27.5L8.5 31.5M10 25L7 27M15 30L13 33"
          stroke="#D93025"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    target: 600,
    decimals: 0,
    suffix: '+',
    label: 'Interns Trained',
    icon: (
      <svg
        className="w-9 h-9 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20 11L6 17.5L20 24L34 17.5L20 11Z"
          stroke="#23438E"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M11 20V26.5C11 28.5 15 30.5 20 30.5C25 30.5 29 28.5 29 26.5V20"
          stroke="#23438E"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M32 18.5V26" stroke="#23438E" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    target: 4.8,
    decimals: 1,
    suffix: '+',
    label: 'Google Rating',
    icon: (
      <svg
        className="w-9 h-9 shrink-0 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20 8.5L23.3 15.4L31 16.5L25.4 21.9L26.8 29.5L20 25.9L13.2 29.5L14.6 21.9L9 16.5L16.7 15.4L20 8.5Z"
          stroke="#23438E"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    target: 25,
    decimals: 0,
    suffix: '+',
    label: 'Enterprise Clients',
    icon: (
      <svg
        className="w-9 h-9 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M9 31V14L17 11V31M17 17H26V31M26 21H31V31M6 31H34"
          stroke="#23438E"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 17H14M12 21H14M12 25H14M20 20H23M20 24H23M28 24H29"
          stroke="#23438E"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
]

const PILLARS = [
  {
    title: 'High-Converting Performance',
    description: 'Optimized performance that converts visitors into customers.',
    icon: (
      <svg className="w-16 h-12 overflow-visible" viewBox="0 0 64 48" fill="none" aria-hidden="true">
        <ellipse cx="34" cy="24" rx="20" ry="14" fill="#E8EEF9" />
        <path
          d="M20 33C18.5 29.8 18 26 19.5 22C21.5 16.5 26.8 13 33 13C39.2 13 44.5 16.5 46.5 22C48 26 47.5 29.8 46 33"
          stroke="#23438E"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M33 13V16M23.5 17L25.5 19M42.5 17L40.5 19"
          stroke="#23438E"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Needle revving from low to high speed */}
        <path
          d="M33 27L33 15.5"
          stroke="#23438E"
          strokeWidth="1.9"
          strokeLinecap="round"
          className="anim-needle"
        />
        <circle cx="33" cy="27" r="2.2" fill="#FFFFFF" stroke="#23438E" strokeWidth="1.7" />
        {/* Animated red speed streaks */}
        <path
          d="M7 22H14"
          stroke="#D93025"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="anim-streak"
          style={{ animationDelay: '0s' }}
        />
        <path
          d="M9 26H15"
          stroke="#D93025"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="anim-streak"
          style={{ animationDelay: '0.2s' }}
        />
        <path
          d="M11 30H14"
          stroke="#D93025"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="anim-streak"
          style={{ animationDelay: '0.4s' }}
        />
      </svg>
    ),
  },
  {
    title: 'Enterprise-Grade Security',
    description: 'Bank-grade protection built directly into your applications.',
    icon: (
      <svg className="w-16 h-12 overflow-visible" viewBox="0 0 64 48" fill="none" aria-hidden="true">
        <ellipse cx="31" cy="24" rx="19" ry="14" fill="#E8EEF9" />
        <g className="anim-shield-pulse">
          <path
            d="M31 10L43 14.5V23.5C43 31 37.8 36.2 31 39C24.2 36.2 19 31 19 23.5V14.5L31 10Z"
            fill="#FFFFFF"
            stroke="#23438E"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <rect
            x="26.5"
            y="22.5"
            width="9"
            height="7.5"
            rx="1.5"
            stroke="#23438E"
            strokeWidth="1.6"
          />
          {/* Shackle clicking down */}
          <path
            d="M28.5 22.5V20C28.5 18.6 29.6 17.5 31 17.5C32.4 17.5 33.5 18.6 33.5 20V22.5"
            stroke="#23438E"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="anim-lock-shackle"
          />
        </g>
        <path
          d="M49 18L54 15M50 23H56M49 28L54 31"
          stroke="#D93025"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="anim-streak"
        />
      </svg>
    ),
  },
  {
    title: 'Scalable Architecture',
    description: 'Architecture designed to grow with your business.',
    icon: (
      <svg className="w-16 h-12 overflow-visible" viewBox="0 0 64 48" fill="none" aria-hidden="true">
        <ellipse cx="30" cy="24" rx="19" ry="14" fill="#E8EEF9" />
        {/* Bottom database layer */}
        <g className="anim-db-layer" style={{ animationDelay: '0s' }}>
          <path
            d="M17 28V34C17 36.2 21.9 38 28 38C34.1 38 39 36.2 39 34V28"
            fill="#FFFFFF"
            stroke="#23438E"
            strokeWidth="1.7"
          />
        </g>
        {/* Middle database layer */}
        <g className="anim-db-layer" style={{ animationDelay: '0.35s' }}>
          <path
            d="M17 21V28C17 30.2 21.9 32 28 32C34.1 32 39 30.2 39 28V21"
            fill="#FFFFFF"
            stroke="#23438E"
            strokeWidth="1.7"
          />
        </g>
        {/* Top database layer */}
        <g className="anim-db-layer" style={{ animationDelay: '0.7s' }}>
          <path
            d="M17 14V21C17 23.2 21.9 25 28 25C34.1 25 39 23.2 39 21V14"
            fill="#FFFFFF"
            stroke="#23438E"
            strokeWidth="1.7"
          />
          <ellipse cx="28" cy="14" rx="11" ry="4" fill="#FFFFFF" stroke="#23438E" strokeWidth="1.7" />
        </g>
        {/* Scaling upward arrow */}
        <path
          d="M48 33V17M48 17L44 21M48 17L52 21"
          stroke="#D93025"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="anim-arrow-lift"
        />
      </svg>
    ),
  },
  {
    title: 'Expert Engineering Team',
    description: 'Skilled developers & designers delivering world-class solutions.',
    icon: (
      <svg className="w-16 h-12 overflow-visible" viewBox="0 0 64 48" fill="none" aria-hidden="true">
        <ellipse cx="31" cy="24" rx="20" ry="14" fill="#E8EEF9" />
        {/* Left team member */}
        <g className="anim-team-member" style={{ animationDelay: '0.2s' }}>
          <circle cx="20" cy="20" r="3.5" fill="#FFFFFF" stroke="#23438E" strokeWidth="1.6" />
          <path
            d="M13.5 32C13.5 28.5 16.4 26 20 26C21.5 26 22.8 26.4 23.8 27"
            stroke="#23438E"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
        {/* Right team member */}
        <g className="anim-team-member" style={{ animationDelay: '0.4s' }}>
          <circle cx="42" cy="20" r="3.5" fill="#FFFFFF" stroke="#23438E" strokeWidth="1.6" />
          <path
            d="M48.5 32C48.5 28.5 45.6 26 42 26C40.5 26 39.2 26.4 38.2 27"
            stroke="#23438E"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
        {/* Center lead engineer */}
        <g className="anim-team-member" style={{ animationDelay: '0s' }}>
          <circle cx="31" cy="17.5" r="4.5" fill="#FFFFFF" stroke="#23438E" strokeWidth="1.8" />
          <path
            d="M22.5 35C22.5 30 26.3 26.5 31 26.5C35.7 26.5 39.5 30 39.5 35"
            fill="#FFFFFF"
            stroke="#23438E"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
        <path
          d="M50 18L55 15M51 23H57M50 28L55 31"
          stroke="#D93025"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="anim-streak"
        />
      </svg>
    ),
  },
]

export default function WhyClientsTrustUs() {
  const statsRef = useRef(null)
  const [hasCounted, setHasCounted] = useState(false)

  useEffect(() => {
    const el = statsRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasCounted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="why-us" className="py-12 sm:py-16 xl:py-20 relative">
      <div className="liquid-container relative">
        {/* Heading + Sketchy Doodles */}
        <div className="text-center max-w-2xl xl:max-w-3xl mx-auto relative">
          <div className="inline-flex items-center justify-center gap-4 relative">
            <svg
              className="hidden sm:block w-8 h-8 text-[#23438E]"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M14 8L24 12M9 15L22 17M12 23L21 21"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                className={hasCounted ? 'ink-draw' : 'ink-draw-paused'}
                style={{ '--dash-len': 45, '--draw-dur': '0.55s', '--draw-delay': '0.1s' }}
              />
            </svg>

            <h2 className="text-[clamp(1.65rem,1.25rem+1.3vw,2.5rem)] font-extrabold text-[#192544] tracking-tight">
              Why Clients{' '}
              <span className="font-script italic font-bold text-[#23438E] text-[1.18em] relative inline-block pr-1">
                Trust
                <svg
                  className="absolute left-0 -bottom-1 w-full h-3 overflow-visible"
                  viewBox="0 0 110 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 7.5C30 3.5 76 3.5 106 6.5"
                    stroke="#D93025"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    className={hasCounted ? 'ink-draw' : 'ink-draw-paused'}
                    style={{ '--dash-len': 120, '--draw-dur': '0.65s', '--draw-delay': '0.15s' }}
                  />
                  <path
                    d="M12 10.5C40 8.5 74 8.5 98 9.8"
                    stroke="#D93025"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    opacity="0.85"
                    className={hasCounted ? 'ink-draw' : 'ink-draw-paused'}
                    style={{ '--dash-len': 100, '--draw-dur': '0.55s', '--draw-delay': '0.4s' }}
                  />
                </svg>
              </span>{' '}
              Us
            </h2>

            <svg
              className="hidden sm:block w-8 h-8 text-[#23438E]"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M18 10L10 13M21 16L11 17M19 22L12 20"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                className={hasCounted ? 'ink-draw' : 'ink-draw-paused'}
                style={{ '--dash-len': 45, '--draw-dur': '0.55s', '--draw-delay': '0.25s' }}
              />
            </svg>
          </div>

          <p className="mt-3 text-[13.5px] sm:text-[14.5px] text-[#5C677D] font-medium leading-relaxed">
            Every line of code, every pixel, and every interaction is crafted to help
            <br className="hidden sm:inline" /> your business grow faster and smarter in the digital world.
          </p>
        </div>

        {/* 4-Column Key Metrics / Stats Bar with Count-up */}
        <div
          ref={statsRef}
          className="mt-9 rounded-2xl bg-[#EEF2F9] border border-[#E1E7F3] px-4 sm:px-6 py-4 shadow-[0_4px_20px_rgba(25,37,68,0.03)]"
        >
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-3 lg:gap-0">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`group flex items-center justify-center gap-3.5 rounded-xl py-2 px-3 hover:bg-white/65 transition-all duration-200 cursor-default ${
                  idx > 0 ? 'lg:border-l lg:border-[#D5DDF0] lg:rounded-l-none' : ''
                }`}
              >
                {stat.icon}
                <div>
                  <div className="text-[clamp(1.5rem,1.25rem+0.8vw,2rem)] font-extrabold text-[#192544] leading-none tracking-tight group-hover:text-[#23438E] transition-colors">
                    <CountUp
                      target={stat.target}
                      decimals={stat.decimals}
                      suffix={stat.suffix}
                      active={hasCounted}
                    />
                  </div>
                  <div className="mt-1 text-[11.5px] sm:text-[12px] font-medium text-[#5C677D]">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Core Value Pillars */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="group bg-white rounded-2xl border border-[#EAECF2] px-5 py-6 text-center shadow-[0_4px_20px_rgba(25,37,68,0.03)] hover:-translate-y-1.5 hover:shadow-[0_14px_30px_rgba(35,67,142,0.1)] hover:border-[#C5D1EA] active:translate-y-0 transition-all duration-250 flex flex-col items-center justify-between cursor-default"
            >
              <div className="flex flex-col items-center">
                <div className="mb-3 group-hover:scale-105 transition-transform duration-250">
                  {pillar.icon}
                </div>
                <h3 className="text-[15px] font-extrabold text-[#192544] leading-snug group-hover:text-[#23438E] transition-colors">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[12px] leading-relaxed text-[#5C677D]">
                  {pillar.description}
                </p>
              </div>

              <svg
                className="w-16 group-hover:w-20 h-2.5 mt-5 text-[#23438E]/55 group-hover:text-[#23438E] transition-all duration-300"
                viewBox="0 0 64 10"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 6C22 4 44 4 60 6.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
