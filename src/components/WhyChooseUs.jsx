import { Handshake, Star, Zap } from 'lucide-react'

const PILLARS = [
  { label: 'On-Time\nDelivery', icon: Zap },
  { label: 'Dedicated\nSupport', icon: Handshake },
  { label: 'Quality\nAssurance', icon: Star },
]

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-8 sm:py-10 xl:py-14">
      <div className="liquid-container">
        <div className="rounded-2xl bg-[#F2F4F9] border border-[#E4E9F3] px-5 sm:px-10 py-6 flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Left: Sketchy Trophy + Heading */}
          <div className="flex items-center gap-5">
            {/* Hand-drawn style trophy SVG */}
            <svg
              className="w-16 h-16 shrink-0"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              {/* Accent sparkles */}
              <path
                d="M11 22L5 18M9 28L3 28M12 34L6 38"
                stroke="#D93025"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              {/* Trophy cup */}
              <path
                d="M21 16H43V27C43 34.5 38 40 32 40C26 40 21 34.5 21 27V16Z"
                fill="#DCE5F7"
                stroke="#23438E"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Handles */}
              <path
                d="M21 19H16C14.5 19 14 21 14 23.5C14 27 16.5 29.5 21 29.5"
                stroke="#23438E"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M43 19H48C49.5 19 50 21 50 23.5C50 27 47.5 29.5 43 29.5"
                stroke="#23438E"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {/* Star inside cup */}
              <path
                d="M32 21.5L33.7 25L37.5 25.5L34.7 28.2L35.4 32L32 30.2L28.6 32L29.3 28.2L26.5 25.5L30.3 25L32 21.5Z"
                fill="#FFFFFF"
                stroke="#23438E"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              {/* Stem & Base */}
              <path
                d="M32 40V47M24 47H40L42 52H22L24 47Z"
                fill="#DCE5F7"
                stroke="#23438E"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div>
              <h2 className="text-[19px] sm:text-[21px] font-extrabold text-[#192544] tracking-tight">
                Why Choose Avadh Web?
              </h2>
              <p className="mt-1 text-[13px] text-[#5C677D] font-medium">
                A partner you can trust for your digital journey.
              </p>
            </div>
          </div>

          {/* Right: 3 Pillars */}
          <div className="w-full lg:w-auto grid grid-cols-1 min-[420px]:grid-cols-3 gap-5 sm:gap-0">
            {PILLARS.map(({ label, icon: Icon }, idx) => (
              <div
                key={label}
                className={`flex flex-col items-center text-center sm:px-7 ${
                  idx > 0 ? 'sm:border-l sm:border-[#D9E0EE]' : ''
                }`}
              >
                <Icon className="w-5 h-5 text-[#23438E] mb-2" strokeWidth={1.8} />
                <span className="text-[12px] font-semibold text-[#192544] whitespace-pre-line leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
