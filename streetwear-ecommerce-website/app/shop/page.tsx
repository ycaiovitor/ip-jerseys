import { Navbar } from "@/components/navbar"
import { ProductGrid } from "@/components/product-grid"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Shop | IP Jerseys Premium Streetwear",
  description:
    "Browse our collection of premium streetwear essentials. Luxury tees crafted for the modern individual.",
}

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
              Shop All
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              Explore our complete collection of premium streetwear essentials.
              Each piece is crafted with intention for those who demand more
              from their wardrobe.
            </p>
          </div>

          <ProductGrid />
        </div>
      </div>

      <Footer />
    </main>
  )
}
