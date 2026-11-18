import { sql } from "drizzle-orm";
import { check, index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

/**
 * DATABASE SCHEMA — the single source of truth for our tables.
 *
 * Drizzle turns this TypeScript into SQL "migrations" (drizzle/ folder):
 *   npm run db:generate  → writes a new .sql migration from changes here
 *   npm run db:migrate   → applies pending migrations to the database
 *
 * Timestamps are stored as Unix seconds (SQLite has no DATE type);
 * Drizzle converts them to JavaScript Date objects for us.
 */

export const LEAD_STATUSES = ["new", "contacted", "in_progress", "completed", "cancelled"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const leads = sqliteTable(
  "leads",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    leadCode: text("lead_code").notNull().unique(), // SSC-20261115-4827

    // Customer details (validated by leadSchema before insert)
    name: text("name").notNull(),
    phone: text("phone").notNull(), // normalised 10 digits
    email: text("email"),
    area: text("area").notNull(), // area slug, e.g. "chromepet" | "other"
    service: text("service").notNull(), // service slug
    acType: text("ac_type"),
    message: text("message"),
    preferredDate: text("preferred_date"), // "YYYY-MM-DD"
    preferredTime: text("preferred_time"), // "morning" | "afternoon" | …

    // Tracking & admin
    source: text("source").notNull(), // hero | booking | popup | contact
    status: text("status", { enum: LEAD_STATUSES }).notNull().default("new"),
    adminNotes: text("admin_notes"),
    ipHash: text("ip_hash"), // SHA-256 of IP + secret — for spam limits, never the raw IP

    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .default(sql`(unixepoch())`),
    updatedAt: integer("updated_at", { mode: "timestamp" })
      .notNull()
      .default(sql`(unixepoch())`)
      .$onUpdate(() => new Date()),
  },
  // Indexes make the admin dashboard's searches/filters and our duplicate check fast.
  (t) => [
    index("leads_phone_idx").on(t.phone),
    index("leads_status_idx").on(t.status),
    index("leads_created_at_idx").on(t.createdAt),
    index("leads_ip_hash_idx").on(t.ipHash),
    // The database itself refuses any status outside our list (defence in depth).
    check(
      "leads_status_check",
      sql.raw(`status IN (${LEAD_STATUSES.map((s) => `'${s}'`).join(", ")})`),
    ),
  ],
);

/** Business owner / staff accounts for the admin dashboard (Phase 10). */
export const admins = sqliteTable("admins", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(), // bcrypt hash — NEVER the real password
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
  lastLoginAt: integer("last_login_at", { mode: "timestamp" }),
});

// Types inferred from the tables — used across the app.
export type Lead = typeof leads.$inferSelect; // a row read from the DB
export type NewLead = typeof leads.$inferInsert; // a row to insert
export type Admin = typeof admins.$inferSelect;
