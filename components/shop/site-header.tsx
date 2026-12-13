import { Zap, ShoppingBag } from 'lucide-react'
import { cn } from '@/lib/utils'

export type View = 'home' | 'product' | 'checkout'

const steps: { id: View; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'product', label: 'Hero' },
  { id: 'checkout', label: 'Checkout' },
]

export function SiteHeader({
  view,
  onNavigate,
  cartCount,
}: {
  view: View
  onNavigate: (view: View) => void
  cartCount: number
}) {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-2 px-4 sm:gap-4 md:px-6">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="flex items-center gap-2 rounded-md font-display text-lg font-bold tracking-tight"
      >
        <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Zap className="size-4 fill-accent text-accent" aria-hidden="true" />
        </span>
        <span className="hidden sm:inline">HeroForge</span>
        <span className="sr-only sm:hidden">HeroForge home</span>
      </button>

      <nav aria-label="Shop steps">
        <ol className="flex items-center gap-1 rounded-full border bg-card p-1">
          {steps.map((step) => {
            const active = step.id === view
            return (
              <li key={step.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(step.id)}
                  aria-current={active ? 'step' : undefined}
                  className={cn(
                    'rounded-full px-2.5 py-1 text-xs sm:px-3 font-medium transition-colors md:text-sm',
                    active
                      ? 'bg-foreground text-background'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {step.label}
                </button>
              </li>
            )
          })}
        </ol>
      </nav>

      <div className="relative flex size-9 items-center justify-center rounded-full border bg-card text-card-foreground">
        <ShoppingBag className="size-4" aria-hidden="true" />
        <span className="sr-only">{`Cart, ${cartCount} items`}</span>
        {cartCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground"
          >
            {cartCount}
          </span>
        )}
      </div>
    </header>
  )
}
