import { cn } from '@/lib/utils'

/** A device frame drawn in CSS. Children render as the screen. */
export function Phone({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'relative aspect-[9/19.2] w-[260px] rounded-[44px] bg-[#111113] p-[9px] shadow-[0_2px_4px_rgba(10,10,10,0.1),0_40px_80px_-24px_rgba(10,10,10,0.45),inset_0_0_0_1.5px_#2c2c30]',
        className
      )}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[36px] bg-[#fafafa]">
        <div className="absolute left-1/2 top-2.5 z-10 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-[#111113]" aria-hidden="true" />
        <div className="flex items-center justify-between px-6 pb-1 pt-3 text-[10px] font-semibold text-fg tnum" aria-hidden="true">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <span className="h-[7px] w-[14px] rounded-[2px] border border-fg/70" />
          </span>
        </div>
        <div className="h-[calc(100%-28px)]">{children}</div>
      </div>
    </div>
  )
}
