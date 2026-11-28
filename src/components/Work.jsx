import { ArrowRight } from 'lucide-react'
import SectionHeader from './SectionHeader'

function RoverMockup() {
  return (
    <div className="relative h-36 w-full rounded-xl bg-[#F3F5FA] border border-[#E5E9F2] p-2 overflow-hidden">
      {/* Desktop portal frame */}
      <div className="w-full h-full bg-white rounded-lg border border-[#E2E6F0] shadow-xs overflow-hidden flex flex-col">
        <div className="h-4 bg-[#F97316] px-2 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
            <span className="w-8 h-1 rounded-full bg-white/80" />
          </div>
          <span className="w-5 h-1 rounded-full bg-white/60" />
        </div>
        <div className="flex-1 p-2 grid grid-cols-12 gap-1.5 bg-[#FAFBFD]">
          <div className="col-span-3 space-y-1">
            <div className="h-2 rounded bg-[#E7ECF5]" />
            <div className="h-2 rounded bg-[#EEF2FA]" />
            <div className="h-2 rounded bg-[#EEF2FA]" />
          </div>
          <div className="col-span-9 space-y-1.5">
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-8 rounded bg-white border border-[#E8ECF4] p-1">
                <div className="w-5 h-1 rounded bg-[#F97316]/60 mb-1" />
                <div className="w-8 h-1.5 rounded bg-[#192544]/75" />
              </div>
              <div className="h-8 rounded bg-white border border-[#E8ECF4] p-1">
                <div className="w-5 h-1 rounded bg-[#23438E]/50 mb-1" />
                <div className="w-7 h-1.5 rounded bg-[#192544]/75" />
              </div>
            </div>
            <div className="h-9 rounded bg-white border border-[#E8ECF4] p-1 space-y-1">
              <div className="w-10 h-1 rounded bg-[#CBD5E1]" />
              <div className="w-full h-1.5 rounded bg-[#EEF2FA]" />
              <div className="w-3/4 h-1.5 rounded bg-[#EEF2FA]" />
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping phone mockup */}
      <div className="absolute right-1.5 bottom-1.5 w-11 h-22 rounded-lg bg-[#162038] p-1 shadow-md border border-[#2C3A5C]">
        <div className="w-full h-full rounded-[5px] bg-white overflow-hidden flex flex-col">
          <div className="h-2.5 bg-[#F97316]" />
          <div className="p-1 space-y-1">
            <div className="h-2 rounded bg-[#EEF2FA]" />
            <div className="h-4 rounded bg-[#F5F7FC] border border-[#E5E9F2]" />
            <div className="h-2.5 rounded bg-[#23438E]" />
          </div>
        </div>
      </div>
    </div>
  )
}

function InstaParkMockup() {
  return (
    <div className="relative h-36 w-full rounded-xl bg-[#F3F5FA] border border-[#E5E9F2] p-2 overflow-hidden">
      <div className="w-full h-full bg-white rounded-lg border border-[#E2E6F0] shadow-xs overflow-hidden flex flex-col">
        <div className="h-5 bg-gradient-to-r from-[#5B4CE6] to-[#7C3AED] px-2 flex items-center justify-between">
          <span className="w-10 h-1.5 rounded-full bg-white/90" />
          <span className="w-3 h-3 rounded-full bg-white/30" />
        </div>
        <div className="flex-1 p-2 space-y-1.5 bg-[#FAFBFD]">
          <div className="grid grid-cols-3 gap-1">
            <div className="h-6 rounded bg-white border border-[#E8ECF4] p-1">
              <div className="w-4 h-1 bg-[#7C3AED]/50 rounded mb-1" />
              <div className="w-6 h-1.5 bg-[#192544]/70 rounded" />
            </div>
            <div className="h-6 rounded bg-white border border-[#E8ECF4] p-1">
              <div className="w-4 h-1 bg-[#10B981]/60 rounded mb-1" />
              <div className="w-6 h-1.5 bg-[#192544]/70 rounded" />
            </div>
            <div className="h-6 rounded bg-white border border-[#E8ECF4] p-1" />
          </div>
          <div className="h-12 rounded bg-white border border-[#E8ECF4] p-1.5 flex items-end gap-1">
            <span className="w-2 h-4 bg-[#7C3AED]/30 rounded-t" />
            <span className="w-2 h-7 bg-[#7C3AED]/60 rounded-t" />
            <span className="w-2 h-5 bg-[#7C3AED]/40 rounded-t" />
            <span className="w-2 h-8 bg-[#5B4CE6] rounded-t" />
          </div>
        </div>
      </div>

      <div className="absolute right-1.5 bottom-1.5 w-11 h-22 rounded-lg bg-white p-1 shadow-md border border-[#DCE2F0]">
        <div className="w-full h-full rounded bg-[#FAFBFD] flex flex-col items-center justify-center p-1 space-y-1">
          <div className="w-6 h-6 rounded-full border-[3px] border-[#7C3AED] border-t-[#E2E8F0]" />
          <div className="w-7 h-1 rounded bg-[#CBD5E1]" />
          <div className="w-6 h-2 rounded bg-[#5B4CE6]" />
        </div>
      </div>
    </div>
  )
}

function ReconciliationMockup() {
  return (
    <div className="relative h-36 w-full rounded-xl bg-[#F3F5FA] border border-[#E5E9F2] p-2 overflow-hidden">
      <div className="w-full h-full bg-white rounded-lg border border-[#E2E6F0] shadow-xs overflow-hidden flex flex-col">
        <div className="h-4 bg-[#F1F4F9] border-b border-[#E2E6F0] px-2 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]" />
          <span className="w-12 h-1.5 rounded bg-[#CBD5E1] ml-1" />
        </div>
        <div className="flex-1 p-2 grid grid-cols-12 gap-1.5 bg-[#FAFBFD]">
          <div className="col-span-4 space-y-1.5">
            <div className="h-9 rounded bg-[#192544] p-1.5 flex flex-col justify-between">
              <span className="w-6 h-1 rounded bg-white/50" />
              <span className="w-8 h-1.5 rounded bg-white" />
            </div>
            <div className="h-10 rounded bg-white border border-[#E8ECF4] p-1 space-y-1">
              <div className="w-full h-1 rounded bg-[#E2E8F0]" />
              <div className="w-3/4 h-1 rounded bg-[#E2E8F0]" />
            </div>
          </div>
          <div className="col-span-8 rounded bg-white border border-[#E8ECF4] p-1.5 space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="w-12 h-1.5 rounded bg-[#192544]/75" />
              <span className="w-5 h-1.5 rounded bg-[#10B981]/60" />
            </div>
            <div className="space-y-1 pt-0.5">
              {[1, 2, 3, 4].map((row) => (
                <div
                  key={row}
                  className="flex items-center justify-between py-0.5 border-b border-[#F1F4F9]"
                >
                  <span className="w-10 h-1 rounded bg-[#CBD5E1]" />
                  <span className="w-5 h-1 rounded bg-[#94A3B8]" />
                  <span className="w-3 h-1 rounded bg-[#23438E]/60" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const PROJECTS = [
  {
    title: 'Rover Training Hub Portal',
    stack: 'React • Node.js • Tailwind',
    description: 'Modern training portal for skill development.',
    Mockup: RoverMockup,
  },
  {
    title: 'InstaPark',
    stack: 'Next.js • PostgreSQL',
    description: 'Cashless parking management system.',
    Mockup: InstaParkMockup,
  },
  {
    title: 'Reconciliation Platform',
    stack: 'React • Node.js',
    description: 'Smart transaction reconciliation.',
    Mockup: ReconciliationMockup,
  },
]

export default function Work({ onOpenContact }) {
  return (
    <section id="work" className="py-10 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Our Work"
          subtitle="A glimpse of what we've built"
          rightSlot={
            <a
              href="#work"
              onClick={onOpenContact}
              className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#192544] border-b border-[#192544]/40 pb-0.5 hover:text-[#23438E] hover:border-[#23438E] transition-colors"
            >
              View All Projects
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {PROJECTS.map(({ title, stack, description, Mockup }) => (
            <article
              key={title}
              className="group bg-white rounded-2xl border border-[#EAECF2] p-4 shadow-[0_4px_20px_rgba(25,37,68,0.03)] hover:shadow-[0_10px_28px_rgba(35,67,142,0.08)] transition-all grid grid-cols-12 gap-3.5 items-center"
            >
              <div className="col-span-6">
                <Mockup />
              </div>

              <div className="col-span-6 flex flex-col justify-between h-full py-0.5">
                <div>
                  <h3 className="text-[14px] font-bold text-[#192544] leading-snug">
                    {title}
                  </h3>
                  <p className="mt-1 text-[10.5px] font-medium text-[#7A869E]">
                    {stack}
                  </p>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-[#5C677D]">
                    {description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onOpenContact}
                  className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-bold text-[#192544] hover:text-[#23438E] transition-colors cursor-pointer self-start"
                >
                  View Project
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
