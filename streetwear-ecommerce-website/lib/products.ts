export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  description: string
  images: string[]
  sizes: string[]
  category: string
  featured?: boolean
  new?: boolean
}

export const products: Product[] = [
  {
    id: "1",
    name: "Essential Oversized Tee",
    price: 85,
    originalPrice: 110,
    description:
      "Premium heavyweight cotton tee with a relaxed oversized fit. Crafted from 100% organic cotton for superior comfort and durability. Features dropped shoulders and a minimalist aesthetic.",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "essentials",
    featured: true,
    new: true,
  },
  {
    id: "2",
    name: "IP Jerseys Logo Tee",
    price: 95,
    description:
      "Signature logo tee featuring our iconic embroidered branding. Made from premium heavyweight cotton with a contemporary boxy fit.",
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80",
    ],
    sizes: ["S", "M", "L", "XL"],
    category: "logo",
    featured: true,
  },
  {
    id: "3",
    name: "Archive Graphic Tee",
    price: 120,
    description:
      "Limited edition graphic tee from our archive collection. Screen-printed artwork on premium cotton with a vintage wash finish.",
    images: [
      "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=800&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80",
    ],
    sizes: ["S", "M", "L", "XL"],
    category: "graphics",
    featured: true,
    new: true,
  },
  {
    id: "4",
    name: "Relaxed Fit Tee",
    price: 75,
    description:
      "Our most comfortable everyday tee. Soft hand feel with a relaxed silhouette that drapes perfectly.",
    images: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "essentials",
  },
  {
    id: "5",
    name: "Premium Basic Tee",
    price: 65,
    description:
      "The perfect basic. Elevated everyday wear crafted from soft premium cotton with a classic fit.",
    images: [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80",
    ],
    sizes: ["S", "M", "L", "XL"],
    category: "essentials",
  },
  {
    id: "6",
    name: "Statement Back Print Tee",
    price: 110,
    originalPrice: 140,
    description:
      "Bold statement piece featuring large-scale back print. Premium heavyweight cotton with a slightly oversized fit.",
    images: [
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    ],
    sizes: ["S", "M", "L", "XL"],
    category: "graphics",
    featured: true,
  },
  {
    id: "7",
    name: "Washed Black Tee",
    price: 90,
    description:
      "Stone-washed vintage black finish gives each piece a unique character. Premium cotton with soft hand feel.",
    images: [
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "essentials",
    new: true,
  },
  {
    id: "8",
    name: "Heavyweight Box Tee",
    price: 105,
    description:
      "Ultra-heavyweight 300gsm cotton with a boxy silhouette. Our most substantial tee for the ultimate premium feel.",
    images: [
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    ],
    sizes: ["S", "M", "L", "XL"],
    category: "essentials",
  },
]

export const categories = [
  { id: "all", name: "All" },
  { id: "essentials", name: "Soccer" },
  { id: "graphics", name: "Basketball" },
  { id: "logo", name: "Rugby" },
]
