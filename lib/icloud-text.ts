import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export interface ICloudText {
  id: number
  section: string
  text_key: string
  text_value: string
  language: string
}

export async function getICloudTextBySection(section: string): Promise<Record<string, string>> {
  const results = await sql`
    SELECT text_key, text_value 
    FROM icloud_text 
    WHERE section = ${section} AND language = 'bg'
  `

  const textMap: Record<string, string> = {}
  results.forEach((row: any) => {
    textMap[row.text_key] = row.text_value
  })

  return textMap
}

export async function getAllICloudText(): Promise<Record<string, Record<string, string>>> {
  const results = await sql`
    SELECT section, text_key, text_value 
    FROM icloud_text 
    WHERE language = 'bg'
    ORDER BY section, text_key
  `

  const textBySectionMap: Record<string, Record<string, string>> = {}

  results.forEach((row: any) => {
    if (!textBySectionMap[row.section]) {
      textBySectionMap[row.section] = {}
    }
    textBySectionMap[row.section][row.text_key] = row.text_value
  })

  return textBySectionMap
}

export async function updateICloudText(section: string, textKey: string, textValue: string): Promise<void> {
  await sql`
    UPDATE icloud_text 
    SET text_value = ${textValue}, updated_at = CURRENT_TIMESTAMP
    WHERE section = ${section} AND text_key = ${textKey} AND language = 'bg'
  `
}
