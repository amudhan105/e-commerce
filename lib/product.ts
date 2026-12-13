export type Edition = {
  id: string
  label: string
  detail: string
  price: number
}

export const product = {
  name: 'Captain Volt',
  series: 'Storm Squad · Series 01',
  image: '/images/captain-volt.png',
  rating: 4.9,
  reviews: 1284,
  description:
    'Fully articulated with 32 points of motion, a fabric cape, and swappable power-fist hands. Charged up and ready for your shelf.',
  features: ['32-point articulation', 'Fabric cape', '3 swappable hands'],
  editions: [
    { id: 'standard', label: '6"', detail: 'Standard', price: 34 },
    { id: 'deluxe', label: '12"', detail: 'Deluxe', price: 59 },
    { id: 'legend', label: '12" LE', detail: 'Glow edition', price: 89 },
  ] satisfies Edition[],
}

export const testimonials = [
  {
    name: 'Maya R.',
    rating: 5,
    quote: 'The cape is real fabric and the joints hold every pose. My son has not put him down.',
  },
  {
    name: 'Jordan T.',
    rating: 5,
    quote: 'Collector quality at a toy price. The glow edition looks unreal on my shelf.',
  },
  {
    name: 'Priya K.',
    rating: 4,
    quote: 'Arrived in two days, packaging was gorgeous. Already eyeing the rest of the squad.',
  },
]

export const SHIPPING = 0
export const TAX_RATE = 0.08

export function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)
}
