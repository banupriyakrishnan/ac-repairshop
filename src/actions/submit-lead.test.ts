import { beforeEach, describe, expect, it, vi } from "vitest";

// Keep the real helpers (toLeadRow …) but replace everything that talks to the network.
vi.mock("@/lib/notify-lead", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/notify-lead")>()),
  emailLead: vi.fn(),
  emailLeadDetails: vi.fn(),
  sheetAppendLead: vi.fn(),
  sheetUpdateLead: vi.fn(),
}));

import { emailLead, emailLeadDetails, sheetAppendLead, sheetUpdateLead } from "@/lib/notify-lead";
import { addLeadDetails, submitLead } from "./submit-lead";

vi.spyOn(console, "error").mockImplementation(() => {}); // keep test output clean

const valid = {
  name: "Ramesh",
  phone: "+91 98765 43210",
  service: "ac-general-service",
  source: "hero",
  tracking: { page: "/", utm_source: "google", utm_campaign: "summer", variant: "a" },
};

const email = vi.mocked(emailLead);
const sheet = vi.mocked(sheetAppendLead);

beforeEach(() => {
  vi.mocked(emailLead).mockReset().mockResolvedValue(undefined);
  vi.mocked(sheetAppendLead).mockReset().mockResolvedValue(undefined);
  vi.mocked(emailLeadDetails).mockReset().mockResolvedValue(undefined);
  vi.mocked(sheetUpdateLead).mockReset().mockResolvedValue(undefined);
});

describe("submitLead (step 1)", () => {
  it("saves a name + mobile + service lead to email AND sheet, with tracking", async () => {
    const res = await submitLead(valid);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.leadCode).toMatch(/^SSC-\d{8}-\d{4}$/);
      expect(res.token).toBeTruthy();
    }
    expect(email).toHaveBeenCalledOnce();
    expect(sheet).toHaveBeenCalledOnce();
    const row = sheet.mock.calls[0][0];
    expect(row.phone).toBe("+91 98765 43210");
    expect(row.service).toBe("AC General Service");
    expect(row).toMatchObject({ source: "hero", page: "/", utm_source: "google", utm_campaign: "summer", variant: "a" });
  });

  it("still succeeds when only ONE channel fails (lead is safe)", async () => {
    email.mockRejectedValue(new Error("Resend down"));
    expect((await submitLead(valid)).ok).toBe(true);
    email.mockResolvedValue(undefined);
    sheet.mockRejectedValue(new Error("Sheet down"));
    expect((await submitLead(valid)).ok).toBe(true);
  });

  it("does NOT show success when BOTH channels fail", async () => {
    email.mockRejectedValue(new Error("Resend down"));
    sheet.mockRejectedValue(new Error("Sheet down"));
    expect((await submitLead(valid)).ok).toBe(false);
  });

  it("re-validates on the server and returns field errors", async () => {
    const res = await submitLead({ ...valid, phone: "123", area: "mumbai" });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.fieldErrors?.phone).toBeDefined();
      expect(res.fieldErrors?.area).toBeDefined();
    }
    expect(email).not.toHaveBeenCalled();
  });

  it("rejects garbage input safely", async () => {
    expect((await submitLead(null)).ok).toBe(false);
    expect((await submitLead("DROP TABLE leads")).ok).toBe(false);
  });

  it("silently 'accepts' honeypot (bot) submissions without delivering", async () => {
    const res = await submitLead({ ...valid, company: "Spam Bot Ltd" });
    expect(res.ok).toBe(true);
    expect(email).not.toHaveBeenCalled();
    expect(sheet).not.toHaveBeenCalled();
  });
});

describe("addLeadDetails (step 2)", () => {
  async function step1() {
    const res = await submitLead(valid);
    if (!res.ok) throw new Error("step 1 failed");
    return { leadCode: res.leadCode, token: res.token, name: "Ramesh", service: "ac-general-service" };
  }

  it("updates the lead when the token matches", async () => {
    const ids = await step1();
    expect((await addLeadDetails({ ...ids, area: "tambaram", preferredTime: "morning" })).ok).toBe(true);
    expect(sheetUpdateLead).toHaveBeenCalledOnce();
    expect(emailLeadDetails).toHaveBeenCalledOnce();
  });

  it("refuses to touch a booking ID with a forged token", async () => {
    const ids = await step1();
    expect((await addLeadDetails({ ...ids, token: "forged", area: "tambaram" })).ok).toBe(false);
    expect((await addLeadDetails({ ...ids, leadCode: "SSC-20260101-1111", area: "tambaram" })).ok).toBe(false);
    expect(sheetUpdateLead).not.toHaveBeenCalled();
  });

  it("does nothing (but succeeds) when step 2 is skipped empty", async () => {
    const ids = await step1();
    expect((await addLeadDetails({ ...ids, area: "", preferredTime: "" })).ok).toBe(true);
    expect(sheetUpdateLead).not.toHaveBeenCalled();
  });
});
