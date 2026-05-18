import { notFound } from "next/navigation"
import { products } from "@/lib/products"
import { Navbar } from "@/components/navbar"
import { ProductDetail } from "@/components/product-detail"
import { Footer } from "@/components/footer"

interface ProductPageProps {
  params: Promise<{
    id: string
  }>
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params
  const product = products.find((p) => p.id === id)

  if (!product) {
    return {
      title: "Product Not Found | IP Jerseys",
    }
  }

  return {
    title: `${product.name} | IP Jerseys Premium Streetwear`,
    description: product.description,
  }
}

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }))
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = products.find((p) => p.id === id)

  if (!product) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <ProductDetail product={product} />
      <Footer />
    </main>
  )
}
