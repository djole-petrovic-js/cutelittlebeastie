/**
 * Load .env file.
 */
import { config } from "dotenv"
/**
 * Check environment variable. It must be set.
 */
const ENVIRONMENT = process.env.ENVIRONMENT || ""

if (!ENVIRONMENT) {
  throw new Error("Environment not set.")
}

config({ path: `./.env.${ENVIRONMENT}` })
/**
 * Just to check if the environment variables are set.
 */
if (!process.env.DB_PASSWORD) {
  throw new Error("Environment variales not set.")
}
/**
 * Drizzle.
 */
import { migrate } from "drizzle-orm/mysql2/migrator"
/**
 * Run migrations.
 */
const runMigrations = async () => {
  const { db, connection } = await import("./lib/database/db")

  console.log("------------ RUN MIGRATIONS ------------")

  await migrate(db, { migrationsFolder: "./drizzle", migrationsTable: "drizzle_migrations" })

  console.log("------------ FINISHED MIGRATIONS ------------")

  connection.end()
}

runMigrations()
