import { beforeEach, describe, expect, it, vi } from "vitest";

// Replace the real email sender (it imports "server-only" and calls Resend).
vi.mock("@/lib/notify-lead", () => ({ emailLead: vi.fn() }));

import { emailLead } from "@/lib/notify-lead";
import { submitLead } from "./submit-lead";

vi.spyOn(console, "error").mockImplementation(() => {}); // keep test output clean

const valid = {
  name: "Ramesh",
  phone: "+91 98765 43210",
  area: "pallavaram",
  service: "ac-general-service",
  source: "booking",
};

const send = vi.mocked(emailLead);

beforeEach(() => {
  send.mockReset();
  send.mockResolvedValue(undefined);
});

describe("submitLead server action", () => {
  it("returns a booking ID like SSC-YYYYMMDD-1234 and emails the lead", async () => {
    const res = await submitLead(valid);
    expect(res.ok).toBe(true);
    if (res.ok) expect(res.leadCode).toMatch(/^SSC-\d{8}-\d{4}$/);
    expect(send).toHaveBeenCalledOnce();
    expect(send.mock.calls[0][0].phone).toBe("9876543210"); // normalised before sending
  });

  it("does NOT show success when the email fails", async () => {
    send.mockRejectedValue(new Error("Resend down"));
    const res = await submitLead(valid);
    expect(res.ok).toBe(false);
  });

  it("re-validates on the server and returns field errors", async () => {
    const res = await submitLead({ ...valid, phone: "123", area: "mumbai" });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.fieldErrors?.phone).toBeDefined();
      expect(res.fieldErrors?.area).toBeDefined();
    }
    expect(send).not.toHaveBeenCalled();
  });

  it("rejects garbage input safely", async () => {
    expect((await submitLead(null)).ok).toBe(false);
    expect((await submitLead("DROP TABLE leads")).ok).toBe(false);
  });

  it("silently 'accepts' honeypot (bot) submissions without emailing", async () => {
    const res = await submitLead({ ...valid, company: "Spam Bot Ltd" });
    expect(res.ok).toBe(true);
    expect(send).not.toHaveBeenCalled();
  });
});
