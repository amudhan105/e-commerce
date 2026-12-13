import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import { testimonials } from '@/lib/product'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={cn(
            'size-3.5',
            i < rating ? 'fill-accent text-accent' : 'text-muted-foreground/40',
          )}
        />
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-heading" className="flex shrink-0 flex-col gap-2">
      <h2 id="testimonials-heading" className="sr-only">
        Customer testimonials
      </h2>
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <li
            key={t.name}
            className={cn(
              'flex flex-col gap-1.5 rounded-2xl bg-card p-3',
              i > 0 && 'hidden md:flex',
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <StarRating rating={t.rating} />
              <span className="text-xs font-medium">{t.name}</span>
            </div>
            <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {`“${t.quote}”`}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
