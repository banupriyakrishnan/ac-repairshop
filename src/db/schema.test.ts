import { desc, eq } from "drizzle-orm";
import { beforeEach, describe, expect, it } from "vitest";

import { admins, leads, type NewLead } from "./schema";
import { createTestDb } from "./test-utils";

let db: Awaited<ReturnType<typeof createTestDb>>["db"];

beforeEach(async () => {
  ({ db } = await createTestDb());
});

const sample: NewLead = {
  leadCode: "SSC-20261115-1234",
  name: "Ramesh",
  phone: "9876543210",
  area: "chromepet",
  service: "ac-gas-filling",
  source: "hero",
};

describe("database schema (real migrations, in-memory SQLite)", () => {
  it("inserts a lead and fills in defaults", async () => {
    const [row] = await db.insert(leads).values(sample).returning();
    expect(row.id).toBe(1);
    expect(row.status).toBe("new");
    expect(row.createdAt).toBeInstanceOf(Date);
    expect(Math.abs(row.createdAt.getTime() - Date.now())).toBeLessThan(5000);
    expect(row.email).toBeNull();
  });

  it("rejects a duplicate lead code (UNIQUE constraint)", async () => {
    await db.insert(leads).values(sample);
    await expect(db.insert(leads).values({ ...sample, phone: "9000000000" })).rejects.toThrow();
  });

  it("rejects an invalid status at the database level (CHECK constraint)", async () => {
    await expect(
      // @ts-expect-error — TypeScript also blocks this; we bypass it to test the DB itself
      db.insert(leads).values({ ...sample, status: "done" }),
    ).rejects.toThrow();
  });

  it("updates status and bumps updatedAt", async () => {
    const [row] = await db.insert(leads).values(sample).returning();
    const [updated] = await db
      .update(leads)
      .set({ status: "contacted" })
      .where(eq(leads.id, row.id))
      .returning();
    expect(updated.status).toBe("contacted");
    expect(updated.updatedAt.getTime()).toBeGreaterThanOrEqual(row.updatedAt.getTime());
  });

  it("queries newest leads first", async () => {
    await db.insert(leads).values([
      { ...sample, leadCode: "SSC-1", createdAt: new Date("2026-11-01") },
      { ...sample, leadCode: "SSC-2", createdAt: new Date("2026-11-10") },
    ]);
    const rows = await db.select().from(leads).orderBy(desc(leads.createdAt));
    expect(rows.map((r) => r.leadCode)).toEqual(["SSC-2", "SSC-1"]);
  });

  it("enforces unique admin emails", async () => {
    const admin = { email: "owner@example.com", name: "Owner", passwordHash: "x" };
    await db.insert(admins).values(admin);
    await expect(db.insert(admins).values(admin)).rejects.toThrow();
  });
});
