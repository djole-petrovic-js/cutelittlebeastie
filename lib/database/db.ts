/**
 * Next.js Core.
 */
import { drizzle, MySql2Database } from "drizzle-orm/mysql2"
import mysql, { Connection } from "mysql2"
/**
 * Environment.
 */
import {
  DB_HOST,
  DB_NAME,
  DB_USERNAME,
  DB_PASSWORD,
  DB_PORT,
  RUNTIME_ENV,
} from "@/lib/constants/environment"
/**
 * Database.
 */
import * as schema from "@/lib/database/schema"
/**
 * Drizzle Database connection.
 */
let db: MySql2Database<typeof schema>
/**
 * MySQL connection.
 */
let connection: Connection
/**
 * Just so that TypeScript doesn't complain about the global variable.
 */
/**
 * Augment NodeJS.Global to include dbConnection.
 */
declare global {
  var dbConnection: MySql2Database<typeof schema> | undefined
}
/**
 * Initialize the database connection.
 *
 * In development, reuse the same connection, so that the hot reload works. (Too many connections error)
 * In production, just create a new connection.
 */
if (global.dbConnection) {
  db = global.dbConnection
} else {
  connection = mysql.createConnection({
    host: DB_HOST,
    user: DB_USERNAME,
    database: DB_NAME,
    password: DB_PASSWORD,
    port: DB_PORT,
  })

  db = drizzle(connection, {
    schema,
    mode: "default",
    logger: RUNTIME_ENV === "DEV",
  })

  if (RUNTIME_ENV === "DEV") {
    global.dbConnection = db
  }
}

export { connection, db }
