import Image from 'next/image'
import { ArrowRight, Truck, ShieldCheck, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroView({ onShop }: { onShop: () => void }) {
  return (
    <section className="relative flex min-h-0 w-full overflow-hidden rounded-3xl bg-hero-dark text-hero-dark-foreground ring-1 ring-hero-dark-foreground/10">
      <Image
        src="/images/hero-squad.png"
        alt="Captain Volt and two Storm Squad action figures posing together"
        fill
        priority
        sizes="100vw"
        className="object-cover object-right"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-hero-dark via-hero-dark/85 to-hero-glow/40 md:bg-gradient-to-r md:from-hero-dark md:via-hero-dark/85 md:to-hero-glow/25"
      />

      <div className="relative flex min-h-0 w-full flex-col justify-between gap-4 p-6 md:max-w-md md:p-8">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
          <Sparkles className="size-3.5" aria-hidden="true" />
          Storm Squad drop is live
        </span>

        <div className="flex flex-col gap-3">
          <h1 className="font-display text-4xl font-bold leading-none tracking-tight text-balance lg:text-5xl">
            Welcome to <span className="text-accent">My Store</span>
          </h1>
          <p className="max-w-sm text-sm leading-relaxed text-hero-dark-foreground/85 text-pretty">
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
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-hero-dark-foreground/85">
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
    </section>
  )
}
