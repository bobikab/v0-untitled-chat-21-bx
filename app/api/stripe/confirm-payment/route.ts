import { type NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-12-18.acacia",
})

export async function POST(request: NextRequest) {
  try {
    const { paymentIntentId } = await request.json()

    console.log("[v0] Confirming payment intent:", paymentIntentId)

    // Retrieve the payment intent to check its status
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId)

    console.log("[v0] Payment intent status:", paymentIntent.status)

    if (paymentIntent.status === "succeeded") {
      return NextResponse.json({
        success: true,
        paymentIntent,
      })
    } else {
      const declineCode = paymentIntent.last_payment_error?.decline_code
      const errorMessage = paymentIntent.last_payment_error?.message

      return NextResponse.json(
        {
          success: false,
          status: paymentIntent.status,
          message: errorMessage || "Payment not completed",
          declineCode: declineCode,
        },
        { status: 400 },
      )
    }
  } catch (error) {
    console.error("[v0] Error confirming payment:", error)

    if (error instanceof Stripe.errors.StripeError) {
      return NextResponse.json(
        {
          error: "Payment failed",
          message: error.message,
          code: error.code,
          declineCode: error.decline_code,
        },
        { status: 400 },
      )
    }

    return NextResponse.json(
      { error: "Failed to confirm payment", details: error instanceof Error ? error.message : String(error) },
      { status: 500 },
    )
  }
}
