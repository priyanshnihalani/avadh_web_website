import { ArrowRight, Code2, Compass, PenTool, Rocket } from 'lucide-react'
import SectionHeader from './SectionHeader'

const STEPS = [
  {
    num: 1,
    title: 'Discover',
    subtitle: 'Understand your goals',
    icon: Compass,
  },
  {
    num: 2,
    title: 'Design',
    subtitle: 'Plan and design solution',
    icon: PenTool,
  },
  {
    num: 3,
    title: 'Develop',
    subtitle: 'Build with precision',
    icon: Code2,
  },
  {
    num: 4,
    title: 'Launch',
    subtitle: 'Go live and grow',
    icon: Rocket,
  },
]

export default function Process() {
  return (
    <section id="process" className="py-12 sm:py-16 xl:py-20 relative">
      <div className="liquid-container relative">
        <SectionHeader
          title="Our Process"
          subtitle="A simple and transparent process"
        />

        {/* Subtle left sparkle */}
        <svg
          className="hidden md:block absolute left-6 top-20 w-5 h-5 text-[#23438E]"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 8L12 12M3 16L11 15"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>

        <div className="max-w-5xl xl:max-w-6xl mx-auto grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-7 items-center gap-6 md:gap-2">
          {STEPS.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={step.num} className="contents">
                <div className="group flex flex-col items-center text-center cursor-default">
                  <div className="relative mb-3.5">
                    <div className="w-13 h-13 rounded-2xl bg-[#EEF2FA] border border-[#DFE6F5] text-[#23438E] flex items-center justify-center group-hover:bg-[#23438E] group-hover:text-white group-hover:border-[#23438E] group-hover:-translate-y-0.5 transition-all duration-200 shadow-xs">
                      <Icon className="w-5 h-5" strokeWidth={1.8} />
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#23438E] text-white text-[11px] font-bold flex items-center justify-center ring-2 ring-[#FAF9F6] shadow-xs group-hover:scale-110 transition-transform duration-200">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="text-[14.5px] font-bold text-[#192544] group-hover:text-[#23438E] transition-colors">
                    {step.title}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] text-[#647087] font-medium">
                    {step.subtitle}
                  </p>
                </div>

                {index < STEPS.length - 1 && (
                  <div className="hidden md:flex justify-center text-[#5C6D91]">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
