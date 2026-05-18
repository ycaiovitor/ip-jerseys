import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AboutSection() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80"
                alt="IP Jorseys Craftsmanship"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-card rounded-lg p-6 hidden lg:flex flex-col justify-center">
              <span className="text-4xl font-bold text-foreground">5+</span>
              <span className="text-sm text-muted-foreground mt-1">
                Years of
                <br />
                Craftsmanship
              </span>
            </div>
          </div>

          <div>
            <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4">
              OUR STORY
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-6">
              Built for Those Who Demand More
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                IP JORSEYS was born from a simple belief: streetwear should be both
                luxurious and accessible. We rejected the idea that quality had
                to come with excessive logos and inflated prices.
              </p>
              <p>
                Every piece in our collection is crafted with intention. From
                the weight of our cotton to the precision of our cuts, we obsess
                over the details so you can focus on making your mark.
              </p>
              <p>
                Our mission is to create timeless essentials that transcend
                trends. Pieces that become the foundation of your wardrobe,
                getting better with every wear.
              </p>
            </div>
            <Button asChild variant="outline" className="mt-8">
              <Link href="/about">
                Learn More
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
