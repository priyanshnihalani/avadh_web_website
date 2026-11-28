import {
  ArrowRight,
  BrainCircuit,
  Code2,
  GraduationCap,
  LayoutGrid,
  Megaphone,
  PenTool,
  Server,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import SectionHeader from './SectionHeader'

const SERVICES = [
  {
    title: 'Domain & Hosting',
    description:
      "A domain is your website's address, while hosting stores all your site's files and content.",
    icon: Server,
    badgeBg: 'bg-[#1D63ED]',
  },
  {
    title: 'Website Designing & Development',
    description:
      "Website design and development involve creating a site's visual aesthetics, user experience, and technical functionality.",
    icon: Code2,
    badgeBg: 'bg-[#D63649]',
  },
  {
    title: 'Mobile Application Development',
    description:
      'Mobile application development is the process of creating software applications that run on mobile devices.',
    icon: Smartphone,
    badgeBg: 'bg-[#0E8A55]',
  },
  {
    title: 'UI-UX & Layout Designing',
    description:
      'Creating intuitive and visually appealing user interfaces and layouts for web and mobile applications.',
    icon: LayoutGrid,
    badgeBg: 'bg-[#F5B81D]',
  },
  {
    title: 'Graphic Designing',
    description:
      'An effective graphic design website features a strong portfolio, clear services, and a compelling about section.',
    icon: PenTool,
    badgeBg: 'bg-[#14B8E4]',
  },
  {
    title: 'Live Project Training & Internship',
    description:
      'Live project training and internships offer hands-on experience, mentorship, certifications, and job-ready technical skills.',
    icon: GraduationCap,
    badgeBg: 'bg-[#A797E8]',
  },
  {
    title: 'Connect Systems using AI & ML',
    description:
      'Integrating AI and Machine Learning (ML) to connect hardware and software is the foundation of modern, intelligent systems.',
    icon: BrainCircuit,
    badgeBg: 'bg-[#D1227D]',
  },
  {
    title: 'Digital Marketing & SEO',
    description:
      'It focuses on creating, optimizing, and promoting content to boost rankings, traffic, and conversions.',
    icon: Megaphone,
    badgeBg: 'bg-[#0E8A55]',
  },
  {
    title: 'Website Security & Maintenance',
    description:
      'It includes security, backups, updates, performance optimization, and ongoing support beyond initial website development.',
    icon: ShieldCheck,
    badgeBg: 'bg-[#EA580C]',
  },
]

export default function Services({ onOpenContact }) {
  return (
    <section id="services" className="relative py-12 sm:py-16 xl:py-20">
      <div className="liquid-container relative">
        <SectionHeader
          title="Our Services"
          subtitle="End-to-end digital solutions, tailored for your needs."
        />

        {/* Top-left sketchy sparkle */}
        <svg
          className="hidden lg:block absolute -left-4 top-14 w-7 h-7 text-[#23438E]"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 22L5 18M15 14L10 6M22 11L21 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path d="M8 26L4 27" stroke="#D93025" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        {/* Bottom-right sketchy sparkle */}
        <svg
          className="hidden lg:block absolute -right-4 bottom-3 w-7 h-7 text-[#23438E]"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10 10L22 8M10 17L24 18M12 24L20 27"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map(({ title, description, icon: Icon }) => (
            <button
              key={title}
              type="button"
              onClick={onOpenContact}
              className="group text-left bg-white rounded-2xl border border-[#EAECF2] p-6 shadow-[0_4px_20px_rgba(25,37,68,0.03)] hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(35,67,142,0.1)] hover:border-[#C5D1EA] active:scale-[0.99] transition-all duration-200 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#EEF2FA] border border-[#DFE6F5] text-[#23438E] flex items-center justify-center shrink-0 group-hover:bg-[#23438E] group-hover:text-white group-hover:border-[#23438E] group-hover:scale-105 group-hover:-rotate-3 transition-all duration-200">
                    <Icon className="w-5 h-5" strokeWidth={1.8} />
                  </div>

                  <ArrowRight className="w-4 h-4 text-[#23438E] opacity-65 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200 shrink-0" />
                </div>

                <h3 className="text-[15.5px] font-bold text-[#192544] group-hover:text-[#23438E] transition-colors">
                  {title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-[#647087]">
                  {description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
