import { useState } from 'react'
import { CheckCircle2, Send, X } from 'lucide-react'

export default function ContactModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  if (!open) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleClose = () => {
    setSubmitted(false)
    setForm({ name: '', email: '', message: '' })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#16223D]/50 backdrop-blur-xs p-4"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-2xl border border-[#EAECF2] shadow-2xl p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 p-1.5 rounded-lg text-[#647087] hover:bg-[#F3F6FC] hover:text-[#192544] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#EEF2FA] text-[#23438E] flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-[#192544]">Message Received!</h3>
            <p className="mt-1.5 text-sm text-[#5C677D]">
              Thanks for reaching out, {form.name || 'friend'}. Our team at AvadhWeb will get back to you shortly.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 rounded-full bg-[#23438E] text-white text-sm font-semibold px-6 py-2.5 hover:bg-[#1B3573] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="font-script text-xl font-bold text-[#23438E]">Let&apos;s Talk</p>
            <h3 className="text-xl font-extrabold text-[#192544]">
              Start a project with AvadhWeb
            </h3>
            <p className="mt-1 text-xs text-[#5C677D]">
              Tell us about your idea and we&apos;ll help bring it to life on the internet.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#192544] mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Meet Patel"
                  className="w-full rounded-xl border border-[#DCE2EE] px-3.5 py-2.5 text-sm text-[#192544] focus:outline-none focus:border-[#23438E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#192544] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-[#DCE2EE] px-3.5 py-2.5 text-sm text-[#192544] focus:outline-none focus:border-[#23438E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#192544] mb-1">
                  Project Details
                </label>
                <textarea
                  rows={3}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us what you're looking to build..."
                  className="w-full rounded-xl border border-[#DCE2EE] px-3.5 py-2.5 text-sm text-[#192544] focus:outline-none focus:border-[#23438E] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#23438E] hover:bg-[#1B3573] text-white text-sm font-semibold px-5 py-3 shadow-sm cursor-pointer transition-colors"
              >
                Send Message
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
