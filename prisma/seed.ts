import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const products = [
  {
    name: 'Urban Oversized Tee — Blaze Print',
    slug: 'urban-oversized-tee-blaze',
    description:
      'Our signature 240 GSM combed-cotton oversized tee with a bold screen-printed chest graphic. Dropped shoulders, ribbed collar, and a boxy streetwear fit that holds its shape wash after wash.',
    price: 1450,
    compareAtPrice: 1900,
    category: 'T-Shirts',
    imageUrl: '/images/products/tee-oversized.png',
    colors: JSON.stringify(['Jet Black', 'Off White', 'Charcoal']),
    sizes: JSON.stringify(['S', 'M', 'L', 'XL', 'XXL']),
    stock: 84,
    featured: true,
    rating: 4.9,
    reviews: 132,
  },
  {
    name: 'Ink Series Graphic Tee',
    slug: 'ink-series-graphic-tee',
    description:
      'Heavyweight 220 GSM tee from our in-house Ink Series line. Water-based screen print with a soft hand-feel and high-density underbase for deep blacks and vivid highlights.',
    price: 1850,
    compareAtPrice: null,
    category: 'T-Shirts',
    imageUrl: '/images/products/tee-ink-series.png',
    colors: JSON.stringify(['Jet Black', 'Storm Grey']),
    sizes: JSON.stringify(['S', 'M', 'L', 'XL']),
    stock: 60,
    featured: true,
    rating: 4.7,
    reviews: 89,
  },
  {
    name: 'Heavyweight Fleece Hoodie',
    slug: 'heavyweight-fleece-hoodie',
    description:
      '400 GSM brushed-fleece hoodie with a puff-print chest logo. Kangaroo pocket, metal-tipped drawcords, and a double-lined hood built for Pakistani winters.',
    price: 3200,
    compareAtPrice: 3800,
    category: 'Hoodies',
    imageUrl: '/images/products/hoodie-fleece.png',
    colors: JSON.stringify(['Charcoal', 'Jet Black', 'Forest']),
    sizes: JSON.stringify(['M', 'L', 'XL', 'XXL']),
    stock: 45,
    featured: true,
    rating: 4.8,
    reviews: 74,
  },
  {
    name: 'Zip-Up Street Hoodie',
    slug: 'zip-up-street-hoodie',
    description:
      'Full-zip hoodie in 380 GSM French terry with embroidered side branding. YKK zipper, split kangaroo pockets, and a slim modern cut.',
    price: 3600,
    compareAtPrice: null,
    category: 'Hoodies',
    imageUrl: '/images/products/hoodie-zipup.png',
    colors: JSON.stringify(['Jet Black', 'Olive']),
    sizes: JSON.stringify(['M', 'L', 'XL']),
    stock: 38,
    featured: false,
    rating: 4.6,
    reviews: 51,
  },
  {
    name: 'Premium Pique Polo',
    slug: 'premium-pique-polo',
    description:
      'Classic pique-knit polo in 220 GSM cotton. Screen-printed tonal chest mark, three-button placket, and a tailored collar that stays crisp all day.',
    price: 1950,
    compareAtPrice: null,
    category: 'Polos',
    imageUrl: '/images/products/polo-pique.png',
    colors: JSON.stringify(['Deep Green', 'Jet Black', 'Maroon']),
    sizes: JSON.stringify(['S', 'M', 'L', 'XL', 'XXL']),
    stock: 70,
    featured: false,
    rating: 4.7,
    reviews: 63,
  },
  {
    name: 'Corporate Embroidered Polo',
    slug: 'corporate-embroidered-polo',
    description:
      'The uniform staple — 240 GSM pique polo with a precision digitized embroidery on the chest. Ideal for team wear; corporate logo customization available on bulk orders.',
    price: 2450,
    compareAtPrice: 2900,
    category: 'Polos',
    imageUrl: '/images/products/polo-corporate.png',
    colors: JSON.stringify(['Jet Black', 'Charcoal']),
    sizes: JSON.stringify(['M', 'L', 'XL', 'XXL']),
    stock: 55,
    featured: true,
    rating: 4.9,
    reviews: 97,
  },
  {
    name: 'Snapback Flat-Bill Cap',
    slug: 'snapback-flat-bill-cap',
    description:
      'Structured six-panel snapback with 3D puff embroidery on the front panel. Adjustable snap closure and a flat bill with green undervisor.',
    price: 1250,
    compareAtPrice: null,
    category: 'Caps',
    imageUrl: '/images/products/cap-snapback.png',
    colors: JSON.stringify(['Jet Black', 'Black/Orange']),
    sizes: JSON.stringify(['Adjustable']),
    stock: 90,
    featured: false,
    rating: 4.5,
    reviews: 42,
  },
  {
    name: 'Washed Dad Cap',
    slug: 'washed-dad-cap',
    description:
      'Low-profile washed-cotton cap with tonal stitching and a soft curved brim. Brass slide buckle closure and a relaxed everyday fit.',
    price: 1100,
    compareAtPrice: 1400,
    category: 'Caps',
    imageUrl: '/images/products/cap-dad.png',
    colors: JSON.stringify(['Faded Charcoal', 'Sand']),
    sizes: JSON.stringify(['Adjustable']),
    stock: 76,
    featured: false,
    rating: 4.4,
    reviews: 33,
  },
  {
    name: 'Sublimated Pro Jersey',
    slug: 'sublimated-pro-jersey',
    description:
      'Full sublimation esports jersey in moisture-wicking micro mesh. Edge-to-edge prints never crack, peel, or fade — your design in full CMYK glory.',
    price: 2200,
    compareAtPrice: null,
    category: 'Jerseys',
    imageUrl: '/images/products/jersey-sublimated.png',
    colors: JSON.stringify(['Inferno', 'Ember']),
    sizes: JSON.stringify(['S', 'M', 'L', 'XL']),
    stock: 48,
    featured: true,
    rating: 4.9,
    reviews: 118,
  },
  {
    name: 'Retro Court Jersey',
    slug: 'retro-court-jersey',
    description:
      'Basketball-inspired mesh jersey with tackle-twill numbers and a drop-tail hem. Vintage cut with modern breathable knit.',
    price: 2400,
    compareAtPrice: 2800,
    category: 'Jerseys',
    imageUrl: '/images/products/jersey-retro.png',
    colors: JSON.stringify(['Ember Orange', 'Jet Black']),
    sizes: JSON.stringify(['M', 'L', 'XL', 'XXL']),
    stock: 42,
    featured: false,
    rating: 4.6,
    reviews: 57,
  },
  {
    name: 'Canvas Market Tote',
    slug: 'canvas-market-tote',
    description:
      '12 oz natural cotton canvas tote with a bold one-color screen print. Reinforced stitched handles carry up to 10 kg — the reusable everyday carry.',
    price: 850,
    compareAtPrice: null,
    category: 'Accessories',
    imageUrl: '/images/products/tote-canvas.png',
    colors: JSON.stringify(['Natural']),
    sizes: JSON.stringify(['One Size']),
    stock: 120,
    featured: false,
    rating: 4.5,
    reviews: 61,
  },
  {
    name: 'Embroidered Bucket Hat',
    slug: 'embroidered-bucket-hat',
    description:
      'Heavy cotton twill bucket hat with a stitched logo and sewn-in brim. Two brass eyelets per side for breathability on hot days.',
    price: 950,
    compareAtPrice: 1200,
    category: 'Accessories',
    imageUrl: '/images/products/bucket-hat.png',
    colors: JSON.stringify(['Jet Black', 'Sand']),
    sizes: JSON.stringify(['S/M', 'L/XL']),
    stock: 65,
    featured: false,
    rating: 4.3,
    reviews: 28,
  },
]

async function main() {
  console.log('Seeding Al-Rahman Printing Press store...')

  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: { ...p, colors: p.colors, sizes: p.sizes },
      create: { ...p, colors: p.colors, sizes: p.sizes },
    })
  }

  const count = await prisma.product.count()
  console.log(`Done. ${count} products in store.`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
