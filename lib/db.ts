import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.NEON_DATABASE_URL || "")

export { sql }

// Helper function to execute queries
export async function query<T>(text: string, params?: (string | number | boolean | null)[]): Promise<T[]> {
  try {
    const result = await sql(text, params)
    return result as T[]
  } catch (error) {
    console.error("[v0] Database query error:", error)
    throw error
  }
}

// Helper function for single row queries
export async function queryOne<T>(text: string, params?: (string | number | boolean | null)[]): Promise<T | null> {
  const results = await query<T>(text, params)
  return results.length > 0 ? results[0] : null
}
