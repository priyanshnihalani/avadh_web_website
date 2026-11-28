import { ArrowDown, ArrowRight } from 'lucide-react'
import heroIllustration from '../assets/hero-illustration.png'

export default function Hero({ onOpenContact }) {
  return (
    <section id="home" className="relative pt-6 pb-10 sm:pt-12 sm:pb-14 xl:pt-16 xl:pb-20 overflow-hidden">
      <div className="liquid-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 xl:gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 relative z-10">
            {/* Subtle sketchy sparkle lines (ink-draw) */}
            <svg
              className="w-7 h-7 -ml-2 sm:-ml-5 -mb-2 text-[#23438E]"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 26L4 22M14 18L8 10M21 15L19 6"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                className="ink-draw"
                style={{ '--dash-len': 40, '--draw-dur': '0.6s', '--draw-delay': '0.1s' }}
              />
              <path
                d="M7 29L3 29"
                stroke="#D93025"
                strokeWidth="1.6"
                strokeLinecap="round"
                className="ink-draw"
                style={{ '--dash-len': 12, '--draw-dur': '0.4s', '--draw-delay': '0.35s' }}
              />
            </svg>

            <p className="font-script text-[clamp(1.35rem,1.05rem+1vw,2rem)] font-semibold text-[#23438E] tracking-wide mb-2">
              Full-Service IT &amp; Digital Agency
            </p>

            <h1 className="text-[clamp(2.15rem,1.35rem+2.5vw,4.1rem)] font-extrabold text-[#192544] leading-[1.1] tracking-[-0.025em]">
              We deliver digital
              <br />
              services built for the{' '}
              <span className="font-script italic font-bold text-[#23438E] text-[1.18em] relative inline-block pr-1">
                internet.
                {/* Hand-drawn red double underline (self-drawing ink animation) */}
                <svg
                  className="absolute left-0 -bottom-1.5 w-full h-3.5 overflow-visible"
                  viewBox="0 0 180 16"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8.5C45 4.2 125 3.5 176 7.5"
                    stroke="#D93025"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    className="ink-draw"
                    style={{ '--dash-len': 190, '--draw-dur': '0.7s', '--draw-delay': '0.25s' }}
                  />
                  <path
                    d="M14 13.5C62 10.5 122 10 166 12.2"
                    stroke="#D93025"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    opacity="0.85"
                    className="ink-draw"
                    style={{ '--dash-len': 170, '--draw-dur': '0.6s', '--draw-delay': '0.55s' }}
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-5 sm:mt-6 text-[clamp(0.95rem,0.88rem+0.3vw,1.18rem)] text-[#535F77] leading-relaxed max-w-xl">
              From custom web &amp; mobile apps to UI/UX, AI/ML integration, cloud hosting, and SEO — we build reliable digital services that help businesses scale.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={onOpenContact}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#23438E] to-[#1B3573] hover:from-[#1D397B] hover:to-[#152B60] text-white text-[14px] xl:text-[15px] font-semibold px-6 py-3.5 shadow-md shadow-[#23438E]/25 hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                Let&apos;s create something
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <a
                href="#services"
                className="group inline-flex items-center gap-1.5 text-[14px] xl:text-[15px] font-bold text-[#192544] border-b-2 border-[#192544]/35 pb-0.5 hover:text-[#23438E] hover:border-[#23438E] transition-colors"
              >
                Explore Services
                <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <img
              src={heroIllustration}
              alt="AvadhWeb Creative Workspace Illustration"
              className="w-full max-w-[560px] xl:max-w-[680px] 2xl:max-w-[780px] h-auto object-contain mix-blend-multiply select-none"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
