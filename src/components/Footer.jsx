import { ArrowRight, Github, Globe, Linkedin, Mail, MapPin, Phone, Youtube } from 'lucide-react'
import logoDarkImg from '../assets/avadhweb-logo-dark.png'

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
]

const SOCIALS = [
  { label: 'LinkedIn', icon: Linkedin, href: '#contact' },
  { label: 'GitHub', icon: Github, href: '#contact' },
  { label: 'Website', icon: Globe, href: '#contact' },
  { label: 'YouTube', icon: Youtube, href: '#contact' },
]

export default function Footer({ onOpenContact }) {
  return (
    <footer id="contact" className="relative bg-[#16223D] text-white mt-8">
      {/* Top organic wave transition from #FAF9F6 page background into #16223D footer */}
      <div className="pointer-events-none absolute -top-7 sm:-top-10 left-0 right-0 w-full overflow-hidden leading-none">
        <svg
          className="w-full h-8 sm:h-11 block"
          viewBox="0 0 1440 48"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 14C180 34 360 36 560 22C760 8 960 4 1180 18C1300 25 1380 24 1440 16V48H0V14Z"
            fill="#16223D"
          />
        </svg>
      </div>

      {/* Layered subtle waves inside footer background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          className="absolute bottom-0 left-0 w-full h-36 sm:h-44 opacity-35"
          viewBox="0 0 1440 180"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 95C240 45 480 125 760 90C1040 55 1260 110 1440 75V180H0V95Z"
            fill="#223560"
          />
          <path
            d="M0 125C280 155 540 85 840 115C1120 143 1300 95 1440 120V180H0V125Z"
            fill="#1D2D52"
          />
        </svg>
      </div>

      <div className="relative liquid-container pt-10 pb-6">
        {/* Top Row: Brand, Links, Socials + CTA */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-7 border-b border-white/10">
          {/* Left: Brand + Tagline */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
            <a href="#home" className="inline-flex items-center shrink-0">
              <img
                src={logoDarkImg}
                alt="AvadhWeb"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </a>

            <div className="hidden sm:block w-px h-8 bg-white/20" />

            <p className="text-[12.5px] text-white/75 leading-snug max-w-[190px]">
              Building better digital experiences together.
            </p>
          </div>

          {/* Center: Nav Links */}
          <nav className="flex flex-wrap items-center gap-6 text-[13px] font-medium text-white/80">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Socials + Let's Talk */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 mr-1">
              {SOCIALS.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-full border border-white/25 flex items-center justify-center text-white/80 hover:text-white hover:border-white/60 hover:bg-white/10 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 rounded-full border border-white/35 hover:border-white hover:bg-white/10 text-white text-[12.5px] font-semibold px-4 py-2 transition-colors cursor-pointer"
            >
              Let&apos;s Talk
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Middle Row: Address & Contact */}
        <div className="py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 border-b border-white/10">
          <div className="lg:col-span-6">
            <h3 className="text-[13.5px] font-bold text-white tracking-wide flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#9AB3E8]" />
              Address
            </h3>
            <p className="mt-2 text-[12.5px] leading-relaxed text-white/75">
              Office no:342, Apple wood city mall
              <br />
              Madhuram, Timbavadi, Moti Palace Twp,
              <br />
              Junagadh, Gujarat 362015
            </p>
          </div>

          <div className="lg:col-span-6 lg:flex lg:flex-col lg:items-end">
            <div>
              <h3 className="text-[13.5px] font-bold text-white tracking-wide">
                Contact
              </h3>
              <div className="mt-2 space-y-2 text-[12.5px] text-white/80">
                <a
                  href="https://wa.me/919510602384"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  {/* WhatsApp outline icon */}
                  <svg
                    className="w-4 h-4 text-[#9AB3E8] shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                  </svg>
                  <span>+91 9510602384</span>
                </a>

                <a
                  href="tel:+919427683910"
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#9AB3E8] shrink-0" />
                  <span>+91 9427683910</span>
                </a>

                <a
                  href="mailto:info@avadhweb.com"
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#9AB3E8] shrink-0" />
                  <span>info@avadhweb.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-white/60">
          <p>&copy; 2026 Avadh Web. All rights reserved.</p>
          <p>
            Designed with <span className="text-[#E03126]">&#10084;</span> in India
          </p>
        </div>
      </div>
    </footer>
  )
}
