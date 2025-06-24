/**
 * Next.js Core.
 */
import { config } from "dotenv"
import { defineConfig } from "drizzle-kit"
/**
 * Check environment variable. It must be set.
 */
const ENVIRONMENT = process.env.ENVIRONMENT || ""

console.log("ENVIRONMENTENVIRONMENT", ENVIRONMENT, process.env.DB_PASSWORD)

if (!ENVIRONMENT) {
  throw new Error("Environment not set.")
}

config({ path: __dirname + `/.env.${ENVIRONMENT}` })

if (!process.env.DB_PASSWORD) {
  throw new Error("Environment variales not set.")
}
/**
 * Drizzle configuration.
 */
export default defineConfig({
  schema: "./lib/database/schema.ts",
  out: "./drizzle",
  dialect: "mysql",
  dbCredentials: {
    host: process.env.DB_HOST || "",
    port: Number(process.env.DB_PORT) || 0,
    user: process.env.DB_USERNAME || "",
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "",
  },
})
