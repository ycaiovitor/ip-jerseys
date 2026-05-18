"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { products, categories, type Product } from "@/lib/products"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ProductGridProps {
  initialCategory?: string
}

export function ProductGrid({ initialCategory = "all" }: ProductGridProps) {
  const [activeCategory, setActiveCategory] = useState(initialCategory)

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory)

  return (
    <div>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={activeCategory === category.id ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCategory(category.id)}
            className={cn(
              "transition-all",
              activeCategory === category.id && "bg-foreground text-background"
            )}
          >
            {category.name}
          </Button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No products found</p>
        </div>
      )}
    </div>
  )
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link
      href={`/product/${product.id}`}
      className="group animate-in fade-in slide-in-from-bottom-4 duration-500"
      style={{ animationDelay: `${index * 50}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] bg-card rounded-lg overflow-hidden mb-4">
        <Image
          src={isHovered && product.images[1] ? product.images[1] : product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition-all duration-500"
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
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        
        {/* Quick view overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-white text-sm font-medium text-center">Quick View</p>
        </div>
      </div>
      
      <div className="space-y-1">
        <h3 className="font-medium text-foreground group-hover:text-muted-foreground transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-foreground font-medium">£{product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              £{product.originalPrice}
            </span>
          )}
        </div>
        <p className="text-xs text-muted-foreground">
          {product.sizes.join(" / ")}
        </p>
      </div>
    </Link>
  )
}
