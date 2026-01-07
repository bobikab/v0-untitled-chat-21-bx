import { NextResponse } from "next/server"
import Stripe from "stripe"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2024-06-20",
})

export async function POST(req: Request) {
  try {
    const { amount, currency, items } = await req.json()

    if (!amount || typeof amount !== "number" || amount <= 0) {
      return NextResponse.json({ error: "Invalid amount provided" }, { status: 400 })
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount), // Amount already in cents from frontend
      currency: currency || "bgn", // Use BGN currency for Bulgarian market
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        items: JSON.stringify(
          items?.map((item: any) => ({ id: item.id, name: item.name, quantity: item.quantity })) || [],
        ),
        order_date: new Date().toISOString(),
      },
    })

    return NextResponse.json({ clientSecret: paymentIntent.client_secret })
  } catch (error: any) {
    console.error("Error creating Payment Intent:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
