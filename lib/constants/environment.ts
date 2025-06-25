/**
 * Application base URL.
 */
export const SITE_BASE_URL: string = process.env.NEXT_PUBLIC_SITE_BASE_URL || ""
/**
 * Set Runtime environment.
 */
export const RUNTIME_ENV: string = SITE_BASE_URL.includes("localhost") ? "DEV" : "LIVE"
/**
 * Contact us email address.
 */
export const CONTACT_US_EMAIL: string = "cutelittlebeaste-inbox.v49rd@passmail.net"
/***************************
 * BEGIN Database variables.
 **************************/
/**
 * Database host URL.
 */
export const DB_HOST: string = process.env.DB_HOST || ""
/**
 * Database name.
 */
export const DB_NAME: string = process.env.DB_NAME || ""
/**
 * Database username.
 */
export const DB_USERNAME: string = process.env.DB_USERNAME || ""
/**
 * Database password.
 */
export const DB_PASSWORD: string = process.env.DB_PASSWORD || ""
/**
 * Database port.
 */
export const DB_PORT: number = parseInt(process.env.DB_PORT || "3306")
/*************************
 * END Database variables.
 ************************/
/*************************
 * BEGIN Google variables.
 ************************/
/**
 * Google search console verification.
 */
export const GOOGLE_SITE_VERIFICATION: string = process.env.GOOGLE_SITE_VERIFICATION || ""
/**
 * Google Analytics tracking ID.
 */
export const GOOGLE_ANALYTICS: string = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS || ""
/***********************
 * END Google variables.
 **********************/
