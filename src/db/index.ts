import "server-only"; // build fails if a Client Component ever imports this file

import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";

import * as schema from "./schema";

/**
 * Database connection.
 *  - Local development: DATABASE_URL=file:local.db  (a SQLite file in the project)
 *  - Production (Vercel): DATABASE_URL=libsql://<db>.turso.io + DATABASE_AUTH_TOKEN
 * Same code for both — only the environment variables change.
 */
const url = process.env.DATABASE_URL;
if (!url) {
  throw new Error("DATABASE_URL is not set. Copy .env.example to .env.local (see README).");
}

// In development Next.js reloads modules on every edit; re-using one client
// via globalThis avoids opening hundreds of connections.
const globalForDb = globalThis as unknown as { libsqlClient?: ReturnType<typeof createClient> };

const client =
  globalForDb.libsqlClient ??
  createClient({
    url,
    authToken: process.env.DATABASE_AUTH_TOKEN, // undefined locally — that's fine
  });

if (process.env.NODE_ENV !== "production") globalForDb.libsqlClient = client;

export const db = drizzle({ client, schema });
