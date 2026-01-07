import { NextResponse } from "next/server"
import Stripe from "stripe"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2024-06-20", // Use the latest API version
})

export async function POST(req: Request) {
  try {
    const { cartItems } = await req.json()

    if (!cartItems || cartItems.length === 0) {
      return NextResponse.json({ error: "No items in cart" }, { status: 400 })
    }

    const line_items = cartItems.map((item: any) => {
      // Ensure price is a number and convert to cents
      const priceInCents = Math.round(Number.parseFloat(item.price.replace(/[^0-9.-]+/g, "")) * 100)

      return {
        price_data: {
          currency: item.currency.toLowerCase() || "usd", // Default to USD if not specified
          product_data: {
            name: item.name,
            images: item.image_url ? [item.image_url] : [], // Optional: add product images
          },
          unit_amount: priceInCents,
        },
        quantity: item.quantity,
      }
    })

    const session = await stripe.checkout.sessions.create({
      line_items,
      mode: "payment",
      success_url: `${req.headers.get("origin")}/bag?success=true`, // Redirect to bag page with success param
      cancel_url: `${req.headers.get("origin")}/bag?canceled=true`, // Redirect to bag page with canceled param
    })

    return NextResponse.json({ url: session.url })
  } catch (error: any) {
    console.error("Error creating checkout session:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
