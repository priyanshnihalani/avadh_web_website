import { useEffect, useState } from 'react'
import { ArrowRight, Award, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react'
import logoImg from '../assets/avadhweb-logo.png'

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  {
    id: 'services',
    label: 'Services',
    href: '#services',
    dropdown: [
      'Domain & Hosting',
      'Website Designing & Development',
      'Mobile Application Development',
      'UI-UX & Layout Designing',
      'Graphic Designing',
      'Live Project Training & Internship',
      'Connect Systems using AI & ML',
      'Digital Marketing & SEO',
      'Website Security & Maintenance',
    ],
  },
  { id: 'why-us', label: 'Why Us', href: '#why-us' },
  { id: 'process', label: 'Process', href: '#process' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
]

export default function Navbar({ onOpenContact }) {
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState('home')

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id)

    const updateActive = () => {
      const scrollY = window.scrollY
      const offset = 150

      // If near the very top, highlight Home
      if (scrollY < 120) {
        setActiveId('home')
        return
      }

      // If near the bottom of the page, highlight the last section (FAQ)
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 60) {
        setActiveId(sectionIds[sectionIds.length - 1])
        return
      }

      let current = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= offset) {
          current = id
        }
      }
      setActiveId(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [])

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#ECEEF4]/70">
      {/* Top Utility Bar: ISO Certified + Contact */}
      <div className="bg-gradient-to-r from-[#1B3573] via-[#23438E] to-[#2563EB] text-white text-[11.5px] sm:text-[12px] font-medium">
        <div className="liquid-container py-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <div className="inline-flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-white/90 shrink-0" />
            <span>ISO Certified : 9001:2015</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <a
              href="tel:+919510602384"
              className="inline-flex items-center gap-1.5 hover:text-white/85 transition-colors"
            >
              <Phone className="w-3 h-3 shrink-0" />
              <span>+91 9510602384</span>
            </a>
            <span className="text-white/40 hidden min-[380px]:inline">|</span>
            <a
              href="mailto:info@avadhweb.com"
              className="inline-flex items-center gap-1.5 hover:text-white/85 transition-colors"
            >
              <Mail className="w-3 h-3 shrink-0" />
              <span>info@avadhweb.com</span>
            </a>
          </div>
        </div>
      </div>

      <div className="liquid-container h-16 sm:h-18 xl:h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={() => setActiveId('home')}
          className="flex items-center shrink-0"
        >
          <img
            src={logoImg}
            alt="AvadhWeb"
            className="h-8 sm:h-9 w-auto object-contain"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#2A3656]">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id

            if (item.dropdown) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <a
                    href={item.href}
                    onClick={() => {
                      setActiveId(item.id)
                      setServicesOpen((prev) => !prev)
                    }}
                    className={`relative inline-flex items-center gap-1 py-2 transition-colors hover:text-[#23438E] ${
                      isActive ? 'font-semibold text-[#192544]' : ''
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="w-3.5 h-3.5 text-[#5C677D]" />
                    <span
                      className={`absolute left-0 right-0 bottom-0.5 h-[2px] rounded-full bg-[#23438E] origin-left transition-transform duration-250 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                  {servicesOpen && (
                    <div className="absolute left-0 top-full pt-1 w-52">
                      <div className="bg-white rounded-xl border border-[#E6EAF2] shadow-lg py-2">
                        {item.dropdown.map((sub) => (
                          <a
                            key={sub}
                            href="#services"
                            onClick={() => {
                              setActiveId('services')
                              setServicesOpen(false)
                            }}
                            className="block px-4 py-2 text-xs font-medium text-[#2A3656] hover:bg-[#F3F6FC] hover:text-[#23438E] transition-colors"
                          >
                            {sub}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            }

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`relative py-2 transition-colors hover:text-[#23438E] ${
                  isActive ? 'font-semibold text-[#192544]' : ''
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 bottom-0.5 h-[2px] rounded-full bg-[#23438E] origin-left transition-transform duration-250 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenContact}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#23438E] hover:bg-[#1B3573] text-white text-[13px] font-semibold px-5 py-2.5 shadow-sm shadow-[#23438E]/20 hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
          >
            Let&apos;s Talk
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-[#192544] hover:bg-[#EEF2FA]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#E6EAF2] px-4 py-4 space-y-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => {
                setActiveId(item.id)
                setMobileOpen(false)
              }}
              className={`block py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                activeId === item.id
                  ? 'bg-[#EEF2FA] text-[#23438E] font-semibold'
                  : 'text-[#192544] hover:bg-[#F3F6FC]'
              }`}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              onOpenContact()
            }}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#23438E] text-white text-sm font-semibold px-5 py-2.5"
          >
            Let&apos;s Talk
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  )
}
