import { neon } from "@neondatabase/serverless"
import { NextResponse } from "next/server"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const {
      firstName,
      lastName,
      businessName,
      businessPhone,
      businessEmail,
      businessWebAddress,
      numberOfEmployees,
      specificDiscussion,
      appleBusinessEmail,
    } = body

    // Validate required fields
    if (!firstName || !lastName || !businessName || !businessPhone || !numberOfEmployees) {
      return NextResponse.json({ error: "Моля, попълнете всички задължителни полета" }, { status: 400 })
    }

    // Insert into database
    const result = await sql`
      INSERT INTO business_inquiries (
        first_name,
        last_name,
        business_name,
        business_phone,
        business_email,
        business_web_address,
        number_of_employees,
        specific_discussion,
        apple_business_email
      ) VALUES (
        ${firstName},
        ${lastName},
        ${businessName},
        ${businessPhone},
        ${businessEmail || null},
        ${businessWebAddress || null},
        ${numberOfEmployees},
        ${specificDiscussion || null},
        ${appleBusinessEmail}
      )
      RETURNING id, created_at
    `

    return NextResponse.json(
      {
        success: true,
        message: "Благодарим ви! Вашето запитване беше изпратено успешно.",
        data: result[0],
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Error submitting business inquiry:", error)
    return NextResponse.json(
      { error: "Възникна грешка при изпращането на формата. Моля, опитайте отново." },
      { status: 500 },
    )
  }
}
