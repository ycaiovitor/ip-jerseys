import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "About | IP Jerseys Premium Streetwear",
  description:
    "Learn about IP Jerseys - our mission to create premium streetwear essentials that transcend trends.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4">
              ABOUT IP JERSEYS
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 text-balance">
              We Create for Those Who Demand More
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              IP Jerseys is a premium streetwear brand built on the belief that
              quality should never be compromised. Every piece tells a story of
              craftsmanship and intention.
            </p>
          </div>
        </div>
      </section>

      {/* Full Width Image */}
      <section className="relative h-[60vh] min-h-[400px]">
        <Image
          src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1920&q=80"
          alt="IP Jerseys Studio"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-background/20" />
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  IP Jerseys was founded in 2019 with a simple mission: create the
                  perfect t-shirt. What started as a pursuit of the ideal basic
                  has evolved into a complete collection of premium streetwear
                  essentials.
                </p>
                <p>
                  We spent over a year sourcing the finest materials,
                  perfecting our cuts, and refining every detail. The result is
                  a collection that feels as good as it looks - pieces that get
                  better with every wear.
                </p>
                <p>
                  Today, IP Jerseys represents a community of individuals who refuse
                  to settle. People who understand that true style is built on a
                  foundation of quality essentials, not fleeting trends.
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Our Values
              </h2>
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    Quality Without Compromise
                  </h3>
                  <p className="text-muted-foreground">
                    We use only premium materials and construction techniques.
                    Every stitch, every seam, every detail is intentional.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    Timeless Over Trendy
                  </h3>
                  <p className="text-muted-foreground">
                    We design pieces that transcend seasons. Our essentials are
                    built to last, both in quality and style.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    Sustainable Practices
                  </h3>
                  <p className="text-muted-foreground">
                    We partner with ethical manufacturers and use sustainable
                    materials whenever possible. Quality that respects the
                    planet.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <span className="text-4xl sm:text-5xl font-bold text-foreground">
                50K+
              </span>
              <p className="text-muted-foreground mt-2">Happy Customers</p>
            </div>
            <div className="text-center">
              <span className="text-4xl sm:text-5xl font-bold text-foreground">
                5+
              </span>
              <p className="text-muted-foreground mt-2">Years of Craft</p>
            </div>
            <div className="text-center">
              <span className="text-4xl sm:text-5xl font-bold text-foreground">
                100%
              </span>
              <p className="text-muted-foreground mt-2">Premium Cotton</p>
            </div>
            <div className="text-center">
              <span className="text-4xl sm:text-5xl font-bold text-foreground">
                30
              </span>
              <p className="text-muted-foreground mt-2">Day Returns</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Image */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                alt="IP Jerseys Process"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80"
                alt="IP Jerseys Quality"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
