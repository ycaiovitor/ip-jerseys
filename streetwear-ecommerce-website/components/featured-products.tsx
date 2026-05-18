"use client"

import Image from "next/image"
import Link from "next/link"
import { products } from "@/lib/products"
import { Badge } from "@/components/ui/badge"

export function FeaturedProducts() {
  const featured = products.filter((p) => p.featured).slice(0, 4)

  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Featured
            </h2>
            <p className="mt-2 text-muted-foreground">
              Curated selection of our most coveted pieces
            </p>
          </div>
          <Link
            href="/shop"
            className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors underline underline-offset-4"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, index) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className="group animate-in fade-in slide-in-from-bottom-4 duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative aspect-[3/4] bg-card rounded-lg overflow-hidden mb-4">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.new && (
                  <Badge className="absolute top-3 left-3 bg-foreground text-background">
                    New
                  </Badge>
                )}
                {product.originalPrice && (
                  <Badge className="absolute top-3 right-3 bg-destructive text-destructive-foreground">
                    Sale
                  </Badge>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
              <h3 className="font-medium text-foreground group-hover:text-muted-foreground transition-colors">
                {product.name}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-foreground">£{product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    £{product.originalPrice}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
