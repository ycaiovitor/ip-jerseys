"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, CreditCard, Lock } from "lucide-react"
import { useCart } from "@/lib/cart"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart()
  const [isProcessing, setIsProcessing] = useState(false)

  const subtotal = total()
  const shipping = subtotal >= 150 ? 0 : 15
  const tax = subtotal * 0.08
  const grandTotal = subtotal + shipping + tax

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    // Stripe integration would go here
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsProcessing(false)
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-background pt-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">
            Your bag is empty
          </h1>
          <p className="text-muted-foreground mb-8">
            Add some items to your bag to continue to checkout.
          </p>
          <Button asChild>
            <Link href="/shop">Continue Shopping</Link>
          </Button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link
            href="/"
            className="text-xl font-bold tracking-[0.3em] text-foreground"
          >
            IP JERSEYS
          </Link>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Lock className="h-4 w-4" />
            Secure Checkout
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Continue Shopping
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Checkout Form */}
          <div>
            <h1 className="text-2xl font-bold text-foreground mb-8">
              Checkout
            </h1>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Contact */}
              <div>
                <h2 className="text-lg font-medium text-foreground mb-4">
                  Contact
                </h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      required
                      className="mt-1.5 bg-input border-border"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping */}
              <div>
                <h2 className="text-lg font-medium text-foreground mb-4">
                  Shipping Address
                </h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        placeholder="John"
                        required
                        className="mt-1.5 bg-input border-border"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        placeholder="Doe"
                        required
                        className="mt-1.5 bg-input border-border"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      placeholder="123 Street Name"
                      required
                      className="mt-1.5 bg-input border-border"
                    />
                  </div>
                  <div>
                    <Label htmlFor="apartment">
                      Apartment, suite, etc. (optional)
                    </Label>
                    <Input
                      id="apartment"
                      placeholder="Apt 4B"
                      className="mt-1.5 bg-input border-border"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        placeholder="New York"
                        required
                        className="mt-1.5 bg-input border-border"
                      />
                    </div>
                    <div>
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        placeholder="NY"
                        required
                        className="mt-1.5 bg-input border-border"
                      />
                    </div>
                    <div>
                      <Label htmlFor="zip">ZIP Code</Label>
                      <Input
                        id="zip"
                        placeholder="10001"
                        required
                        className="mt-1.5 bg-input border-border"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(555) 555-5555"
                      className="mt-1.5 bg-input border-border"
                    />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div>
                <h2 className="text-lg font-medium text-foreground mb-4">
                  Payment
                </h2>

                {/* Express Checkout */}
                <div className="mb-6">
                  <p className="text-sm text-muted-foreground mb-3">
                    Express checkout
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      className="h-12 bg-black hover:bg-black/90 text-white border-black"
                    >
                      <svg
                        className="h-5 w-5 mr-2"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M17.72 7.77c-.41.03-.83.1-1.24.22-.82.24-1.59.64-2.3 1.16l-.78-.95c.86-.63 1.79-1.12 2.8-1.44.5-.16 1.02-.26 1.55-.31l-.03 1.32zm-4.3 6.12c.01-.67.19-1.32.5-1.9.3-.58.73-1.1 1.27-1.49l.78.95c-.4.3-.73.67-.96 1.1-.23.43-.36.9-.37 1.38l-1.22-.04zm2.89 3.93c-.39.15-.8.25-1.21.3l-.08-1.32c.33-.03.65-.11.95-.23.6-.24 1.11-.64 1.51-1.14l.96.78c-.51.64-1.18 1.15-1.93 1.49-.07.04-.13.08-.2.12zm-7.24-6.23c.23-.43.55-.81.95-1.11l.78.95c-.29.22-.53.5-.71.83-.18.32-.29.68-.32 1.05l-1.22-.04c.05-.6.24-1.19.52-1.68z" />
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                      </svg>
                      Apple Pay
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="h-12 bg-white hover:bg-gray-50 text-black border-gray-300"
                    >
                      <svg
                        className="h-5 w-5 mr-2"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                      </svg>
                      Google Pay
                    </Button>
                  </div>
                </div>

                <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <Separator />
                  </div>
                  <div className="relative flex justify-center">
                    <span className="bg-background px-4 text-sm text-muted-foreground">
                      Or pay with card
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <div className="relative mt-1.5">
                      <Input
                        id="cardNumber"
                        placeholder="4242 4242 4242 4242"
                        required
                        className="bg-input border-border pr-10"
                      />
                      <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiry">Expiration Date</Label>
                      <Input
                        id="expiry"
                        placeholder="MM / YY"
                        required
                        className="mt-1.5 bg-input border-border"
                      />
                    </div>
                    <div>
                      <Label htmlFor="cvc">CVC</Label>
                      <Input
                        id="cvc"
                        placeholder="123"
                        required
                        className="mt-1.5 bg-input border-border"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="nameOnCard">Name on Card</Label>
                    <Input
                      id="nameOnCard"
                      placeholder="John Doe"
                      required
                      className="mt-1.5 bg-input border-border"
                    />
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full text-base py-6"
                disabled={isProcessing}
              >
                                {isProcessing ? "Processing..." : `Pay £${grandTotal.toFixed(2)}`}
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                By completing your purchase, you agree to our Terms of Service
                and Privacy Policy.
              </p>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:pl-8 lg:border-l lg:border-border">
            <h2 className="text-lg font-medium text-foreground mb-6">
              Order Summary
            </h2>

            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="flex gap-4"
                >
                  <div className="relative w-20 h-24 bg-card rounded overflow-hidden flex-shrink-0">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-foreground text-background text-xs flex items-center justify-center rounded-full">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground text-sm">
                      {item.product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Size: {item.size}
                    </p>
                    <p className="text-sm font-medium text-foreground mt-1">
                      £{item.product.price * item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Separator className="my-6" />

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                                <span className="text-foreground">£{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                                <span className="text-foreground">
                  {shipping === 0 ? "Free" : `£${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax</span>
                                <span className="text-foreground">£{tax.toFixed(2)}</span>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="flex justify-between text-lg font-medium">
              <span className="text-foreground">Total</span>
                            <span className="text-foreground">£{grandTotal.toFixed(2)}</span>
            </div>

            {shipping === 0 && (
              <p className="text-sm text-muted-foreground mt-4">
                You qualify for free shipping!
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
