export default function SectionHeader({ title, subtitle, rightSlot }) {
  return (
    <div className="relative mb-9">
      <div className="flex flex-col items-center text-center">
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <span className="w-8 sm:w-14 h-[1.5px] bg-[#A7B4CE]" />
          <h2 className="text-[clamp(1.35rem,1.1rem+0.9vw,2rem)] font-extrabold text-[#192544] tracking-tight">
            {title}
          </h2>
          <span className="w-8 sm:w-14 h-[1.5px] bg-[#A7B4CE]" />
        </div>
        {subtitle && (
          <p className="mt-1.5 text-[clamp(0.8125rem,0.78rem+0.18vw,0.95rem)] text-[#5C677D] font-medium">
            {subtitle}
          </p>
        )}
      </div>

      {rightSlot && (
        <div className="mt-3 sm:mt-0 sm:absolute sm:right-0 sm:bottom-0 flex justify-center">
          {rightSlot}
        </div>
      )}
    </div>
  )
}
