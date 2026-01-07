import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    // Get session token from cookies
    const sessionToken = request.cookies.get("session_token")?.value

    if (!sessionToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get user from session
    const sessions = await sql`
      SELECT user_id FROM sessions 
      WHERE session_token = ${sessionToken} 
      AND expires_at > NOW()
    `

    if (sessions.length === 0) {
      return NextResponse.json({ error: "Invalid session" }, { status: 401 })
    }

    const userId = sessions[0].user_id

    // Fetch user's orders with items
    const orders = await sql`
      SELECT 
        o.id,
        o.order_number,
        o.total_price,
        o.delivery_option,
        o.delivery_address,
        o.payment_method,
        o.status,
        o.created_at,
        json_agg(
          json_build_object(
            'id', oi.id,
            'product_id', oi.product_id,
            'product_name', oi.product_name,
            'product_image_url', oi.product_image_url,
            'quantity', oi.quantity,
            'price', oi.price,
            'selected_options', oi.selected_options
          )
        ) as items
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      WHERE o.user_id = ${userId}
      GROUP BY o.id
      ORDER BY o.created_at DESC
    `

    return NextResponse.json({ orders })
  } catch (error) {
    console.error("[v0] Error fetching orders:", error)
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    // Get session token from cookies
    const sessionToken = request.cookies.get("session_token")?.value

    if (!sessionToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get user from session
    const sessions = await sql`
      SELECT user_id FROM sessions 
      WHERE session_token = ${sessionToken} 
      AND expires_at > NOW()
    `

    if (sessions.length === 0) {
      return NextResponse.json({ error: "Invalid session" }, { status: 401 })
    }

    const userId = sessions[0].user_id

    // Get order data from request body
    const orderData = await request.json()

    // Generate order number if not provided
    const orderNumber =
      orderData.orderNumber || `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    // Insert order into database
    const [order] = await sql`
      INSERT INTO orders (
        user_id,
        order_number,
        total_price,
        delivery_option,
        delivery_address,
        payment_method,
        status
      ) VALUES (
        ${userId},
        ${orderNumber},
        ${orderData.totalPrice || 0},
        ${orderData.deliveryOption || null},
        ${orderData.deliveryAddress || null},
        ${orderData.paymentMethod || null},
        'completed'
      )
      RETURNING id, order_number
    `

    // Insert order items
    if (orderData.items && orderData.items.length > 0) {
      for (const item of orderData.items) {
        await sql`
          INSERT INTO order_items (
            order_id,
            product_id,
            product_name,
            product_image_url,
            quantity,
            price,
            selected_options
          ) VALUES (
            ${order.id},
            ${item.id || null},
            ${item.name || "Unknown Product"},
            ${item.image_url || null},
            ${item.quantity || 1},
            ${item.price || 0},
            ${JSON.stringify(item.selectedOptions || {})}
          )
        `
      }
    }

    return NextResponse.json({
      success: true,
      orderId: order.id,
      orderNumber: order.order_number,
    })
  } catch (error) {
    console.error("[v0] Error creating order:", error)
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }
}
