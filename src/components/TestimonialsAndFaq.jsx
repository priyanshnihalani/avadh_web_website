import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import SectionHeader from './SectionHeader'

const FAQS = [
  {
    question: 'What technologies do you specialize in?',
    answer:
      'We specialize in modern web and mobile stacks including React, Next.js, Node.js, Tailwind CSS, PostgreSQL, MongoDB, and AI integrations tailored to your business needs.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'A standard business website takes 2–4 weeks, while custom web applications, portals, or mobile apps typically take 4–10 weeks depending on scope and integrations.',
  },
  {
    question: 'Do you provide ongoing support after launch?',
    answer:
      'Yes! We offer dedicated post-launch maintenance, security updates, performance monitoring, and feature iterations so your product keeps running smoothly.',
  },
  {
    question: 'Can you work with existing website code?',
    answer:
      'Absolutely. We regularly audit, refactor, redesign, and add new features to existing codebases without disrupting your live users.',
  },
]

export default function TestimonialsAndFaq() {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <section id="faq" className="py-12 sm:py-16 xl:py-20">
      <div className="liquid-container-narrow">
        <SectionHeader
          title="Frequently Asked Questions"
          subtitle="Quick answers to common questions."
        />

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx
            return (
              <div
                key={faq.question}
                className={`bg-white rounded-xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-[#C5D1EA] shadow-[0_8px_24px_rgba(35,67,142,0.07)]'
                    : 'border-[#EAECF2] shadow-[0_2px_10px_rgba(25,37,68,0.02)] hover:border-[#D5DDF0]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FAFBFD] transition-colors"
                >
                  <span className="text-[14px] font-bold text-[#192544]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#5C677D] shrink-0 transition-transform duration-300 ease-out ${
                      isOpen ? 'rotate-180 text-[#23438E]' : ''
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-4 pt-2 text-[13px] leading-relaxed text-[#5C677D] border-t border-[#F2F4F8]">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
