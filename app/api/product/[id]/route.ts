import { neon } from "@neondatabase/serverless"
import type { NextRequest } from "next/server"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const productId = params.id

    if (!productId) {
      return Response.json({ error: "Product ID is required" }, { status: 400 })
    }

    console.log("Fetching product with ID:", productId)

    // Get product details with images and translations
    const productResult = await sql`
      SELECT 
        p.id,
        p.original_id,
        p.reference_number,
        p.product_code,
        p.price_with_vat,
        p.original_client_price,
        p.currency,
        p.manufacturer_id,
        p.status,
        p.created_at,
        p.updated_at,
        pt.name as product_name,
        pt.description,
        m.name as manufacturer_name,
        COALESCE(
          json_agg(
            json_build_object(
              'url', pi.url,
              'position', pi.position
            ) ORDER BY pi.position
          ) FILTER (WHERE pi.url IS NOT NULL),
          '[]'::json
        ) as images
      FROM products p
      LEFT JOIN product_images pi ON p.id = pi.product_id
      LEFT JOIN product_translations pt ON p.id = pt.product_id AND pt.language_code = 'bg'
      LEFT JOIN manufacturers m ON p.manufacturer_id = m.id
      WHERE p.id = ${productId}
        AND p.status IN (0, 1, 2)
      GROUP BY p.id, p.original_id, p.reference_number, p.product_code, 
               p.price_with_vat, p.original_client_price, p.currency, 
               p.manufacturer_id, p.status, p.created_at, p.updated_at, 
               pt.name, pt.description, m.name
    `

    if (!productResult || productResult.length === 0) {
      return Response.json({ error: "Product not found" }, { status: 404 })
    }

    const product = productResult[0]

    // Get product parameters
    const parametersResult = await sql`
      SELECT 
        ppl.parameter_id,
        ppl.option_id,
        par.id as param_id,
        part.name as parameter_name,
        po.id as opt_id,
        pot.value as option_value
      FROM product_parameters_link ppl
      INNER JOIN parameters par ON ppl.parameter_id = par.id
      INNER JOIN parameter_translations part ON par.id = part.parameter_id AND part.language_code = 'bg'
      INNER JOIN parameter_options po ON ppl.option_id = po.id
      INNER JOIN parameter_option_translations pot ON po.id = pot.option_id AND pot.language_code = 'bg'
      WHERE ppl.product_id = ${productId}
      ORDER BY part.name, pot.value
    `

    // Get product categories
    const categoriesResult = await sql`
      SELECT
        c.id,
        c.name,
        c.parent_id
      FROM product_categories_link pcl
      INNER JOIN categories c ON pcl.category_id = c.id
      WHERE pcl.product_id = ${productId}
    `

    // Get related products from the same category
    const relatedProductsResult = await sql`
      SELECT DISTINCT
        p2.id,
        p2.product_code,
        p2.price_with_vat,
        p2.original_client_price,
        p2.currency,
        pt2.name as product_name,
        (
          SELECT pi2.url 
          FROM product_images pi2 
          WHERE pi2.product_id = p2.id 
          ORDER BY pi2.position 
          LIMIT 1
        ) as image_url
      FROM products p2
      INNER JOIN product_categories_link pcl2 ON p2.id = pcl2.product_id
      LEFT JOIN product_translations pt2 ON p2.id = pt2.product_id AND pt2.language_code = 'bg'
      WHERE pcl2.category_id IN (
        SELECT pcl.category_id 
        FROM product_categories_link pcl 
        WHERE pcl.product_id = ${productId}
      )
      AND p2.id != ${productId}
      AND p2.status IN (0, 1, 2)
      ORDER BY p2.id
      LIMIT 6
    `

    // Extract image URLs
    const imageUrls =
      Array.isArray(product.images) && product.images.length > 0
        ? product.images.map((img: any) => img.url).filter((url: string) => url && url.trim())
        : ["/placeholder.svg?height=600&width=600"]

    // Group parameters by parameter name
    const groupedParameters = parametersResult.reduce((acc: any, param: any) => {
      if (!acc[param.parameter_name]) {
        acc[param.parameter_name] = {
          id: param.parameter_id,
          name: param.parameter_name,
          options: [],
        }
      }
      acc[param.parameter_name].options.push({
        id: param.option_id,
        value: param.option_value,
      })
      return acc
    }, {})

    // Calculate final price: original_client_price + 20%
    const originalPrice = Number.parseFloat(product.original_client_price || "0")
    const finalPrice = originalPrice * 1.2

    const transformedProduct = {
      id: product.id,
      original_id: product.original_id,
      reference_number: product.reference_number,
      product_code: product.product_code,
      name: product.product_name || product.product_code || `Product ${product.id}`,
      description: product.description,
      final_price: finalPrice.toFixed(2),
      currency: product.currency,
      manufacturer_id: product.manufacturer_id,
      manufacturer_name: product.manufacturer_name,
      status: product.status,
      image_urls: imageUrls,
      parameters: Object.values(groupedParameters),
      categories: categoriesResult,
      related_products: relatedProductsResult.map((rp: any) => {
        const rpOriginalPrice = Number.parseFloat(rp.original_client_price || "0")
        const rpFinalPrice = rpOriginalPrice * 1.2
        return {
          id: rp.id,
          name: rp.product_name || rp.product_code || `Product ${rp.id}`,
          final_price: rpFinalPrice.toFixed(2),
          currency: rp.currency,
          image_url: rp.image_url || "/placeholder.svg?height=300&width=300",
        }
      }),
    }

    console.log("Returning product:", {
      id: transformedProduct.id,
      name: transformedProduct.name,
      imageCount: transformedProduct.image_urls.length,
      parameterCount: transformedProduct.parameters.length,
      relatedCount: transformedProduct.related_products.length,
    })

    return Response.json({ product: transformedProduct })
  } catch (error) {
    console.error("Error fetching product:", error)
    return Response.json(
      {
        error: "Failed to fetch product",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}
