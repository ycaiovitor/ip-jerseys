"use client"

import { Star, Quote } from "lucide-react"

const reviews = [
  {
    id: 1,
    name: "Marcus J.",
    location: "Los Angeles, CA",
    rating: 5,
    text: "The quality is unmatched. I've been wearing IP Jerseys essentials for over a year now and they only get better with age. The heavyweight cotton is exactly what I've been looking for.",
    product: "Essential Oversized Tee",
  },
  {
    id: 2,
    name: "Sarah K.",
    location: "New York, NY",
    rating: 5,
    text: "Finally found a brand that understands minimalist luxury. The fit is perfect and the attention to detail is incredible. Worth every penny.",
    product: "IP Jerseys Logo Tee",
  },
  {
    id: 3,
    name: "James L.",
    location: "London, UK",
    rating: 5,
    text: "These tees are my new uniform. The cut, the fabric, everything is premium. Customer service was also excellent when I had sizing questions.",
    product: "Premium Basic Tee",
  },
]

export function Reviews() {
  return (
    <section className="py-24 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers who have elevated their
            wardrobe with IP Jerseys essentials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={review.id}
              className="bg-background p-8 rounded-lg relative animate-in fade-in slide-in-from-bottom-4 duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-muted/30" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-foreground text-foreground"
                  />
                ))}
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                &quot;{review.text}&quot;
              </p>

              <div className="border-t border-border pt-4">
                <p className="font-medium text-foreground">{review.name}</p>
                <p className="text-sm text-muted-foreground">
                  {review.location}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Purchased: {review.product}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
