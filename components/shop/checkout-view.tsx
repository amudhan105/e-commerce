'use client'

import { useState, type ChangeEvent, type FormEvent } from 'react'
import Image from 'next/image'
import { ArrowLeft, Lock, CircleCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatPrice, product, SHIPPING, TAX_RATE } from '@/lib/product'
import type { Order } from './shop-app'

function formatCard(value: string) {
  return value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim()
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}

const inputClass =
  'h-10 w-full rounded-lg border border-input bg-card px-3 text-sm outline-none transition-shadow placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30'

export function CheckoutView({
  order,
  onBack,
  onDone,
}: {
  order: Order
  onBack: () => void
  onDone: () => void
}) {
  const [card, setCard] = useState('')
  const [expiry, setExpiry] = useState('')
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle')

  const edition =
    product.editions.find((e) => e.id === order.editionId) ??
    product.editions[0]
  const subtotal = edition.price * order.quantity
  const tax = subtotal * TAX_RATE
  const total = subtotal + SHIPPING + tax

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('processing')
    setTimeout(() => setStatus('success'), 1200)
  }

  return (
    <section className="grid min-h-0 w-full grid-cols-1 gap-4 md:grid-cols-5">
      <aside className="hidden min-h-0 flex-col justify-between gap-4 rounded-3xl bg-foreground p-6 text-background md:col-span-2 md:flex">
        <div className="flex flex-col gap-4">
          <button
            type="button"
            onClick={onBack}
            className="flex w-fit items-center gap-1.5 rounded-md text-xs text-background/70 hover:text-background"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to hero
          </button>
          <div className="flex items-center gap-3">
            <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-hero">
              <Image src={product.image} alt="" fill sizes="64px" className="object-contain" />
            </div>
            <div className="flex flex-1 flex-col">
              <p className="font-display font-bold">{product.name}</p>
              <p className="text-xs text-background/70">
                {`${edition.label} ${edition.detail} · Qty ${order.quantity}`}
              </p>
            </div>
            <p className="text-sm font-semibold">{formatPrice(subtotal)}</p>
          </div>
        </div>

        <dl className="flex flex-col gap-2 text-sm">
          <div className="flex justify-between text-background/70">
            <dt>Subtotal</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between text-background/70">
            <dt>Shipping</dt>
            <dd>Free</dd>
          </div>
          <div className="flex justify-between text-background/70">
            <dt>Tax</dt>
            <dd>{formatPrice(tax)}</dd>
          </div>
          <div className="mt-1 flex justify-between border-t border-background/15 pt-3 font-display text-xl font-bold">
            <dt>Total</dt>
            <dd className="text-accent">{formatPrice(total)}</dd>
          </div>
        </dl>
      </aside>

      <div className="flex min-h-0 flex-col rounded-3xl bg-card p-5 md:col-span-3 md:p-6">
        {status === 'success' ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
            <CircleCheck className="size-12 text-primary" aria-hidden="true" />
            <h1 className="font-display text-2xl font-bold">Hero incoming!</h1>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {`Captain Volt is suiting up. Your ${formatPrice(total)} order is confirmed.`}
            </p>
            <Button onClick={onDone} className="mt-2 rounded-full px-5">
              Back to home
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-1 flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <h1 className="font-display text-xl font-bold">Payment</h1>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Lock className="size-3.5" aria-hidden="true" />
                Demo checkout — no real charge
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 flex flex-col gap-1 sm:col-span-1">
                <label htmlFor="name" className="text-xs font-medium">Name on card</label>
                <input id="name" name="name" required autoComplete="cc-name" placeholder="Diana Prince" className={inputClass} />
              </div>
              <div className="col-span-2 flex flex-col gap-1 sm:col-span-1">
                <label htmlFor="email" className="text-xs font-medium">Email</label>
                <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@hq.com" className={inputClass} />
              </div>
              <div className="col-span-2 flex flex-col gap-1">
                <label htmlFor="card" className="text-xs font-medium">Card number</label>
                <input
                  id="card"
                  name="card"
                  required
                  inputMode="numeric"
                  autoComplete="cc-number"
                  placeholder="4242 4242 4242 4242"
                  pattern="(\d{4} ){3}\d{4}"
                  value={card}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setCard(formatCard(e.target.value))}
                  className={`${inputClass} font-mono tracking-wider`}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="expiry" className="text-xs font-medium">Expiry</label>
                <input
                  id="expiry"
                  name="expiry"
                  required
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  placeholder="MM/YY"
                  pattern="(0[1-9]|1[0-2])/\d{2}"
                  value={expiry}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setExpiry(formatExpiry(e.target.value))}
                  className={`${inputClass} font-mono`}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="cvc" className="text-xs font-medium">CVC</label>
                <input id="cvc" name="cvc" required inputMode="numeric" autoComplete="cc-csc" placeholder="123" pattern="\d{3,4}" maxLength={4} className={`${inputClass} font-mono`} />
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={status === 'processing'}
              className="h-11 w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {status === 'processing' ? 'Processing…' : `Pay ${formatPrice(total)}`}
            </Button>
          </form>
        )}
      </div>
    </section>
  )
}
