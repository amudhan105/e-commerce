'use client'

import { useState } from 'react'
import { product } from '@/lib/product'
import { cn } from '@/lib/utils'
import { SiteHeader, type View } from './site-header'
import { HeroView } from './hero-view'
import { ProductView } from './product-view'
import { CheckoutView } from './checkout-view'

export type Order = {
  editionId: string
  quantity: number
}

export function ShopApp() {
  const [view, setView] = useState<View>('home')
  const [order, setOrder] = useState<Order>({
    editionId: product.editions[0].id,
    quantity: 1,
  })

  return (
    <div
      className={cn(
        'flex h-dvh flex-col overflow-hidden transition-colors duration-500',
        view === 'home' &&
          '[background-color:var(--hero-dark)] bg-gradient-to-b from-hero-dark via-hero-dark to-hero-glow/50 text-hero-dark-foreground',
      )}
    >
      <SiteHeader
        view={view}
        onNavigate={setView}
        cartCount={view === 'checkout' ? order.quantity : 0}
      />
      <main className="flex min-h-0 flex-1 px-4 pb-4 md:px-6 md:pb-6">
        <div
          key={view}
          className="flex min-h-0 w-full animate-in fade-in slide-in-from-bottom-2 duration-300"
        >
          {view === 'home' && <HeroView onShop={() => setView('product')} />}
          {view === 'product' && (
            <ProductView
              order={order}
              onChange={setOrder}
              onBuy={() => setView('checkout')}
            />
          )}
          {view === 'checkout' && (
            <CheckoutView
              order={order}
              onBack={() => setView('product')}
              onDone={() => setView('home')}
            />
          )}
        </div>
      </main>
    </div>
  )
}
