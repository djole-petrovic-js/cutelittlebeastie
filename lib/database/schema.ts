/**
 * Next.js Core.
 */
import { relations } from "drizzle-orm"
import { createInsertSchema } from "drizzle-zod"

import { mysqlTable, timestamp, varchar, text, int } from "drizzle-orm/mysql-core"
/**
 * Beasties table.
 */
export const Beasties = mysqlTable("Beasties", {
  id: int("id", { unsigned: true }).primaryKey().autoincrement(),
  youtubeId: varchar("youtubeId", { length: 255 }).notNull(),
  shortName: varchar("shortName", { length: 255 }).notNull(),
  fullName: varchar("fullName", { length: 255 }).notNull(),
  description: text("description").notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
  slug: varchar("slug", { length: 255 }).notNull(),
})
/**
 * Validation schema for inserting a beastie.
 */
export const insertBeastieSchema = createInsertSchema(Beasties, {
  youtubeId: (schema) =>
    schema
      .min(3, {
        message: "Beastie YouTube ID must be at least 3 characters long.",
      })
      .max(255, {
        message: "Beastie YouTube ID must be at most 255 characters long.",
      }),
  shortName: (schema) =>
    schema
      .min(3, {
        message: "Beastie short name must be at least 3 characters long.",
      })
      .max(255, {
        message: "Beastie short name must be at most 255 characters long.",
      }),
  fullName: (schema) =>
    schema
      .min(3, {
        message: "Beastie full name must be at least 3 characters long.",
      })
      .max(255, {
        message: "Beastie full name must be at most 255 characters long.",
      }),
  description: (schema) =>
    schema
      .min(3, {
        message: "Beastie description must be at least 3 characters long.",
      })
      .max(1000, {
        message: "Beastie description must be at most 1000 characters long.",
      }),
  slug: (schema) =>
    schema
      .min(3, {
        message: "Beastie slug must be at least 3 characters long.",
      })
      .max(255, {
        message: "Beastie slug must be at most 255 characters long.",
      }),
})
/**
 * Beasties Images table.
 */
export const BeastiesImages = mysqlTable("BeastiesImages", {
  id: int("id", { unsigned: true }).primaryKey().autoincrement(),
  beastieId: int("beastieId", { unsigned: true })
    .notNull()
    .references(() => Beasties.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  imageUrl: varchar("imageUrl", { length: 255 }).notNull(),
  type: varchar("type", { length: 20 }).notNull().default("landscape"),
  primaryImage: int("primaryImage", { unsigned: true }).default(0),
})
/**
 * Validation schema for inserting a beastie image.
 */
export const insertBeastieImageSchema = createInsertSchema(BeastiesImages, {
  beastieId: (schema) =>
    schema.int().min(1, {
      message: "Beastie ID must be a positive integer.",
    }),
  imageUrl: (schema) =>
    schema
      .min(3, {
        message: "Beastie image URL must be at least 3 characters long.",
      })
      .max(255, {
        message: "Beastie image URL must be at most 255 characters long.",
      }),
  type: (schema) =>
    schema
      .min(3, {
        message: "Beastie image type must be at least 3 characters long.",
      })
      .max(20, {
        message: "Beastie image type must be at most 20 characters long.",
      }),
  primaryImage: (schema) => schema.int().default(0),
})
/*************************************************
 * BEGIN One - Many - Beasties to Beasties Images.
 ************************************************/
export const BeastiesToBeastiesImagesRelations = relations(Beasties, ({ many }) => ({
  BeastiesImages: many(BeastiesImages),
}))

export const BeastiesImagesToBeastiesRelations = relations(BeastiesImages, ({ one }) => ({
  Beastie: one(Beasties, {
    fields: [BeastiesImages.beastieId],
    references: [Beasties.id],
  }),
}))
/************************************************
 * END One - Many - Beasties to Beasties Images.
 ************************************************/
