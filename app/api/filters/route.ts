import { neon } from "@neondatabase/serverless"
import type { NextRequest } from "next/server"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const categoryId = searchParams.get("categoryId")

    console.log("Filters API called with categoryId:", categoryId)

    if (!categoryId) {
      return Response.json({
        error: "Category ID is required",
        manufacturers: [],
        parameters: [],
      })
    }

    // Get manufacturers that actually have products in this category
    let manufacturers = []
    try {
      const manufacturerResult = await sql`
        SELECT DISTINCT m.id, m.name, COUNT(p.id) as product_count
        FROM manufacturers m
        INNER JOIN products p ON m.id = p.manufacturer_id
        INNER JOIN product_categories_link pcl ON p.id = pcl.product_id
        WHERE pcl.category_id = ${categoryId}
          AND m.name IS NOT NULL 
          AND m.name != ''
          AND p.status IN (0, 1, 2)
        GROUP BY m.id, m.name
        HAVING COUNT(p.id) > 0
        ORDER BY m.name
      `

      manufacturers = manufacturerResult.map((m: any) => ({
        id: m.id,
        name: m.name,
        productCount: Number.parseInt(m.product_count),
      }))

      console.log("Found manufacturers for category:", manufacturers.length)
    } catch (error) {
      console.error("Error fetching manufacturers:", error)
      manufacturers = []
    }

    // Get parameters that actually exist for products in this category
    let parameters = []
    try {
      const parametersWithOptionsResult = await sql`
        SELECT DISTINCT
          par.id as parameter_id,
          part.name as parameter_name,
          po.id as option_id,
          pot.value as option_value,
          COUNT(DISTINCT p.id) as product_count
        FROM products p
        INNER JOIN product_categories_link pcl ON p.id = pcl.product_id
        INNER JOIN product_parameters_link ppl ON p.id = ppl.product_id
        INNER JOIN parameters par ON ppl.parameter_id = par.id
        INNER JOIN parameter_translations part ON par.id = part.parameter_id
        INNER JOIN parameter_options po ON ppl.option_id = po.id
        INNER JOIN parameter_option_translations pot ON po.id = pot.option_id
        WHERE pcl.category_id = ${categoryId}
          AND p.status IN (0, 1, 2)
          AND part.language_code = 'bg' 
          AND pot.language_code = 'bg'
          AND part.name IS NOT NULL 
          AND part.name != ''
          AND pot.value IS NOT NULL 
          AND pot.value != ''
        GROUP BY par.id, part.name, po.id, pot.value
        HAVING COUNT(DISTINCT p.id) > 0
        ORDER BY par.id, po.id
      `

      console.log("Found parameter-option combinations:", parametersWithOptionsResult.length)

      // Group by parameter
      const parametersMap = new Map()

      parametersWithOptionsResult.forEach((row: any) => {
        const paramId = row.parameter_id
        const paramName = row.parameter_name
        const optionId = row.option_id
        const optionValue = row.option_value
        const productCount = Number.parseInt(row.product_count)

        if (!parametersMap.has(paramId)) {
          parametersMap.set(paramId, {
            id: paramId,
            name: paramName,
            display_name: paramName,
            options: [],
          })
        }

        const param = parametersMap.get(paramId)

        // Check if option already exists (avoid duplicates)
        const existingOption = param.options.find((opt: any) => opt.id === optionId)
        if (!existingOption) {
          param.options.push({
            id: optionId,
            value: optionValue,
            productCount: productCount,
          })
        }
      })

      // Convert to array and filter out parameters with no options
      parameters = Array.from(parametersMap.values()).filter((param: any) => param.options.length > 0)

      console.log("Final parameters with options:", parameters.length)
      if (parameters.length > 0) {
        console.log("Sample parameter:", {
          name: parameters[0].display_name,
          optionCount: parameters[0].options.length,
          firstOption: parameters[0].options[0]?.value,
        })
      }
    } catch (error) {
      console.error("Error processing parameters:", error)
      console.error("Error details:", error instanceof Error ? error.message : String(error))
      parameters = []
    }

    const response = {
      manufacturers,
      parameters,
    }

    console.log("Returning filters:", {
      manufacturerCount: response.manufacturers.length,
      parameterCount: response.parameters.length,
    })

    return Response.json(response)
  } catch (error) {
    console.error("Error fetching filters:", error)
    return Response.json(
      {
        error: "Failed to fetch filters",
        details: error instanceof Error ? error.message : String(error),
        manufacturers: [],
        parameters: [],
      },
      { status: 500 },
    )
  }
}
