export function PageHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <header>
      <h1 className="h-display max-w-[16ch] animate-rise text-[clamp(2.4rem,5.4vw,4rem)]">{title}</h1>
      <p className="measure mt-5 animate-rise text-[1.1rem] leading-relaxed text-fg-muted [animation-delay:80ms]">{intro}</p>
    </header>
  )
}
