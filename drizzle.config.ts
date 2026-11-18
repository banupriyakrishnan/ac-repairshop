import { defineConfig } from "drizzle-kit";

// drizzle-kit runs outside Next.js, so it doesn't load .env.local by itself.
// Node 20.12+ can load it natively — no "dotenv" package needed.
try {
  process.loadEnvFile(".env.local");
} catch {
  // no .env.local (e.g. in CI) — use real environment variables
}

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set (see .env.example)");

const common = {
  schema: "./src/db/schema.ts",
  out: "./drizzle", // generated SQL migrations (commit these to Git)
  strict: true, // ask for confirmation before data-losing changes
  verbose: true,
};

// Local file → plain "sqlite" dialect. Turso cloud → "turso" dialect (needs a token).
export default url.startsWith("file:")
  ? defineConfig({ ...common, dialect: "sqlite", dbCredentials: { url } })
  : defineConfig({
      ...common,
      dialect: "turso",
      dbCredentials: { url, authToken: process.env.DATABASE_AUTH_TOKEN! },
    });
