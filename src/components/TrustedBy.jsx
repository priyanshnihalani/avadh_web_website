import { CarFront, GraduationCap, LayoutGrid, RefreshCw } from 'lucide-react'

const CLIENTS = [
  { name: 'Rover Training Hub', icon: GraduationCap },
  { name: 'InstaPark', icon: CarFront },
  { name: 'Reconciliation', icon: RefreshCw },
  { name: 'RTH Portal', icon: LayoutGrid },
]

export default function TrustedBy() {
  return (
    <section className="py-5 border-y border-[#E9ECF3]/80 bg-[#F4F5F8]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5 shrink-0">
            <p className="text-[12px] leading-snug text-[#5C677D] font-medium text-center md:text-left">
              Trusted by
              <br />
              <span className="text-[#2B3754] font-semibold">Growing Businesses</span>
            </p>
            <div className="hidden md:block w-px h-8 bg-[#DCE1EC]" />
          </div>

          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-6 items-center">
            {CLIENTS.map(({ name, icon: Icon }) => (
              <div
                key={name}
                className="flex items-center justify-center md:justify-start gap-2.5 text-[#5D687E] hover:text-[#192544] transition-colors"
              >
                <span className="w-8 h-8 rounded-lg bg-[#E9EDF5] flex items-center justify-center text-[#4F5D78]">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-[13px] font-semibold tracking-tight">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
