import Image from 'next/image'
import { Minus, Plus, Star, Zap, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { formatPrice, product } from '@/lib/product'
import type { Order } from './shop-app'
import { Testimonials } from './testimonials'

export function ProductView({
  order,
  onChange,
  onBuy,
}: {
  order: Order
  onChange: (order: Order) => void
  onBuy: () => void
}) {
  const edition =
    product.editions.find((e) => e.id === order.editionId) ??
    product.editions[0]

  const setQuantity = (quantity: number) =>
    onChange({ ...order, quantity: Math.min(5, Math.max(1, quantity)) })

  return (
    <div className="flex min-h-0 w-full flex-col gap-3">
    <section className="grid min-h-0 flex-1 grid-cols-1 gap-4 md:grid-cols-2">
      <div className="relative hidden min-h-0 overflow-hidden rounded-3xl bg-hero md:block">
        <Image
          src={product.image}
          alt="Captain Volt action figure in a blue suit with a yellow lightning emblem, fist raised"
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
        <span className="absolute top-4 left-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
          Bestseller
        </span>
      </div>

      <div className="flex min-h-0 flex-col justify-between gap-3 rounded-3xl bg-card p-5 md:p-6">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium uppercase tracking-wider text-primary">
            {product.series}
          </p>
          <div className="flex items-end justify-between gap-4">
            <h1 className="font-display text-3xl font-bold leading-none tracking-tight">
              {product.name}
            </h1>
            <p className="font-display text-2xl font-bold">
              {formatPrice(edition.price)}
            </p>
          </div>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="size-3.5 fill-accent text-accent" aria-hidden="true" />
            <span className="font-medium text-foreground">{product.rating}</span>
            {`· ${product.reviews.toLocaleString()} reviews`}
          </p>
          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground text-pretty">
            {product.description}
          </p>
          <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
            {product.features.map((f) => (
              <li key={f} className="flex items-center gap-1">
                <Check className="size-3.5 text-primary" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-xs font-medium text-muted-foreground">
            Edition
          </legend>
          <div className="grid grid-cols-3 gap-2">
            {product.editions.map((e) => {
              const selected = e.id === edition.id
              return (
                <label
                  key={e.id}
                  className={cn(
                    'flex cursor-pointer flex-col rounded-xl border-2 px-3 py-2 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                    selected
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-input',
                  )}
                >
                  <input
                    type="radio"
                    name="edition"
                    value={e.id}
                    checked={selected}
                    onChange={() => onChange({ ...order, editionId: e.id })}
                    className="sr-only"
                  />
                  <span className="font-display text-sm font-bold">{e.label}</span>
                  <span className="text-xs text-muted-foreground">{e.detail}</span>
                </label>
              )
            })}
          </div>
        </fieldset>

        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-full border">
            <button
              type="button"
              onClick={() => setQuantity(order.quantity - 1)}
              disabled={order.quantity <= 1}
              aria-label="Decrease quantity"
              className="flex size-11 items-center justify-center rounded-full disabled:opacity-40"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <span className="w-6 text-center text-sm font-semibold" aria-live="polite">
              {order.quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity(order.quantity + 1)}
              disabled={order.quantity >= 5}
              aria-label="Increase quantity"
              className="flex size-11 items-center justify-center rounded-full disabled:opacity-40"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
          <Button
            size="lg"
            onClick={onBuy}
            className="h-11 flex-1 gap-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Zap className="size-4 fill-accent text-accent" aria-hidden="true" />
            Buy Now
            <span className="hidden sm:inline">
              {`· ${formatPrice(edition.price * order.quantity)}`}
            </span>
          </Button>
        </div>
      </div>
    </section>
    <Testimonials />
    </div>
  )
}
