import Image from 'next/image'
import { ArrowRight, Truck, ShieldCheck, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroView({ onShop }: { onShop: () => void }) {
  return (
    <section className="grid min-h-0 w-full grid-cols-1 gap-4 md:grid-cols-5">
      <div className="flex min-h-0 flex-col justify-between gap-4 rounded-3xl bg-foreground p-6 text-background md:col-span-2 md:p-8">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
          <Sparkles className="size-3.5" aria-hidden="true" />
          Storm Squad drop is live
        </span>

        <div className="flex flex-col gap-3">
          <h1 className="font-display text-4xl font-bold leading-none tracking-tight text-balance lg:text-5xl">
            Assemble your <span className="text-accent">shelf of heroes.</span>
          </h1>
          <p className="max-w-sm text-sm leading-relaxed text-background/70 text-pretty">
            Collector-grade, fully articulated action figures. Engineered like
            gadgets, built for epic poses.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <Button
            size="lg"
            onClick={onShop}
            className="h-11 w-fit gap-2 rounded-full bg-primary px-5 text-primary-foreground hover:bg-primary/90"
          >
            Meet Captain Volt
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-background/70">
            <li className="flex items-center gap-1.5">
              <Truck className="size-3.5" aria-hidden="true" />
              Free 2-day shipping
            </li>
            <li className="flex items-center gap-1.5">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              Lifetime joint warranty
            </li>
          </ul>
        </div>
      </div>

      <div className="relative hidden min-h-0 overflow-hidden rounded-3xl bg-hero md:col-span-3 md:block">
        <Image
          src="/images/hero-squad.png"
          alt="Captain Volt and two Storm Squad action figures posing together"
          fill
          priority
          sizes="(min-width: 768px) 60vw, 100vw"
          className="object-cover"
        />
        <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-card/90 px-4 py-2.5 backdrop-blur">
          <span className="font-display text-sm font-bold">Storm Squad</span>
          <span className="h-4 w-px bg-border" aria-hidden="true" />
          <span className="text-xs text-muted-foreground">From $34</span>
        </div>
      </div>
    </section>
  )
}
