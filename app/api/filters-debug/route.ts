import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    console.log("Debug: Checking database structure...")

    // Check parameters table structure
    const parametersSchema = await sql`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = 'parameters' 
      ORDER BY ordinal_position
    `

    // Check parameter_options table structure
    const parameterOptionsSchema = await sql`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = 'parameter_options' 
      ORDER BY ordinal_position
    `

    // Check parameter_translations table structure
    const parameterTranslationsSchema = await sql`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = 'parameter_translations' 
      ORDER BY ordinal_position
    `

    // Check manufacturers table structure
    const manufacturersSchema = await sql`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = 'manufacturers' 
      ORDER BY ordinal_position
    `

    // Check product_parameters_link table structure
    const productParametersLinkSchema = await sql`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = 'product_parameters_link' 
      ORDER BY ordinal_position
    `

    // Get sample data from each table
    const sampleParameters = await sql`
      SELECT * FROM parameters LIMIT 3
    `

    const sampleParameterOptions = await sql`
      SELECT * FROM parameter_options LIMIT 3
    `

    const sampleManufacturers = await sql`
      SELECT * FROM manufacturers LIMIT 3
    `

    return Response.json({
      schemas: {
        parameters: parametersSchema,
        parameter_options: parameterOptionsSchema,
        parameter_translations: parameterTranslationsSchema,
        manufacturers: manufacturersSchema,
        product_parameters_link: productParametersLinkSchema,
      },
      sampleData: {
        parameters: sampleParameters,
        parameter_options: sampleParameterOptions,
        manufacturers: sampleManufacturers,
      },
    })
  } catch (error) {
    console.error("Debug error:", error)
    return Response.json(
      {
        error: "Debug failed",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}
