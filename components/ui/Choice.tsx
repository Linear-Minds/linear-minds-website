import { cn } from '@/lib/utils'

/** Segmented radio option: a native radio styled as a pill. */
export function Choice({
  name,
  value,
  checked,
  onChange,
  children,
}: {
  name: string
  value: string
  checked: boolean
  onChange: () => void
  children: React.ReactNode
}) {
  return (
    <label
      className={cn(
        'cursor-pointer select-none rounded-full border px-4 py-2 text-[0.9rem] font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand',
        checked ? 'border-brand bg-brand-soft text-brand-ink' : 'border-line-strong bg-white text-fg-soft hover:border-[#a1a1aa] hover:text-fg'
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      {children}
    </label>
  )
}
