import { neon } from "@neondatabase/serverless"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const sql = neon(process.env.DATABASE_URL!)
    const menuData = await sql`
      SELECT id, name, href, parent_id, position
      FROM menu_items 
      ORDER BY parent_id NULLS FIRST, position ASC
    `

    // Build navigation structure
    const navItems: any[] = []
    const dropdownData: { [key: string]: any } = {}

    // Get main navigation items (parent_id is null)
    const mainItems = menuData.filter((item: any) => item.parent_id === null)

    // Helper function to check if an item has children
    const hasChildren = (itemId: number) => {
      return menuData.some((item: any) => item.parent_id === itemId)
    }

    // Helper function to get children of an item
    const getChildren = (itemId: number) => {
      return menuData
        .filter((item: any) => item.parent_id === itemId)
        .sort((a: any, b: any) => a.position - b.position)
        .map((child: any) => ({
          name: child.name,
          href: child.href || "/",
          hasChildren: hasChildren(child.id),
          children: hasChildren(child.id) ? getChildren(child.id) : [],
        }))
    }

    mainItems.forEach((item: any) => {
      const itemHasChildren = hasChildren(item.id)

      navItems.push({
        name: item.name,
        href: item.href || "#",
        hasDropdown: itemHasChildren,
      })

      if (itemHasChildren) {
        // Get all sub-items for this main item
        const subItems = menuData.filter((subItem: any) => subItem.parent_id === item.id)

        // Create a single 'main' section containing all sub-items
        dropdownData[item.name] = {
          main: {
            title: item.name, // Use the main item's name as the section title
            links: subItems
              .sort((a: any, b: any) => a.position - b.position)
              .map((subItem: any) => ({
                name: subItem.name,
                href: subItem.href || "/",
                hasChildren: hasChildren(subItem.id),
                children: hasChildren(subItem.id) ? getChildren(subItem.id) : [],
              })),
          },
        }
      }
    })

    return NextResponse.json({ navItems, dropdownData })
  } catch (error) {
    console.error("Failed to fetch navigation data:", error)
    return NextResponse.json({ error: "Database connection failed" }, { status: 500 })
  }
}
