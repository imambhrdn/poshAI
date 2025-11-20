import { pgTable, text, timestamp, boolean, integer, jsonb, index } from "drizzle-orm/pg-core";

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  image: text("image"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
});

export const plushieGeneration = pgTable("plushie_generation", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  originalImageUrl: text("original_image_url").notNull(),
  plushieImageUrl: text("plushie_image_url"),
  status: text("status", { enum: ['uploading', 'processing', 'generating', 'completed', 'failed', 'cancelled'] })
    .notNull()
    .default('uploading'),
  style: text("style", { enum: ['cute-anime', 'realistic', 'cartoon', 'chibi', 'minimalist', 'artistic'] })
    .notNull()
    .default('cute-anime'),
  settings: jsonb("settings").notNull(),
  metadata: jsonb("metadata").notNull(),
  fileSize: integer("file_size").notNull(), // in bytes
  originalFileName: text("original_file_name").notNull(),
  dimensions: jsonb("dimensions").notNull(), // { width: number, height: number }
  processingTime: integer("processing_time"), // in seconds
  generationId: text("generation_id").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
  completedAt: timestamp("completed_at"),
}, (table) => ({
  userIdIdx: index("plushie_generation_user_id_idx").on(table.userId),
  statusIdx: index("plushie_generation_status_idx").on(table.status),
  createdAtIdx: index("plushie_generation_created_at_idx").on(table.createdAt),
  generationIdIdx: index("plushie_generation_generation_id_idx").on(table.generationId),
}));
