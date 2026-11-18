import { describe, expect, it, vi } from "vitest";

import { submitLead } from "./submit-lead";

vi.spyOn(console, "log").mockImplementation(() => {}); // keep test output clean

const valid = {
  name: "Ramesh",
  phone: "+91 98765 43210",
  area: "pallavaram",
  service: "ac-general-service",
  source: "booking",
};

describe("submitLead server action", () => {
  it("returns a booking ID like SSC-YYYYMMDD-1234 for a valid lead", async () => {
    const res = await submitLead(valid);
    expect(res.ok).toBe(true);
    if (res.ok) expect(res.leadCode).toMatch(/^SSC-\d{8}-\d{4}$/);
  });

  it("re-validates on the server and returns field errors", async () => {
    const res = await submitLead({ ...valid, phone: "123", area: "mumbai" });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.fieldErrors?.phone).toBeDefined();
      expect(res.fieldErrors?.area).toBeDefined();
    }
  });

  it("rejects garbage input safely", async () => {
    expect((await submitLead(null)).ok).toBe(false);
    expect((await submitLead("DROP TABLE leads")).ok).toBe(false);
  });

  it("silently 'accepts' honeypot (bot) submissions", async () => {
    const log = vi.mocked(console.log);
    log.mockClear();
    const res = await submitLead({ ...valid, company: "Spam Bot Ltd" });
    expect(res.ok).toBe(true);
    expect(log).not.toHaveBeenCalled(); // bot lead was NOT processed
  });
});
