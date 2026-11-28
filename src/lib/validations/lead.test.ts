import { describe, expect, it } from "vitest";

import { leadDetailsSchema, leadSchema, todayIST } from "./lead";

/** A valid quick-form lead; each test changes one thing. */
const valid = {
  name: "Ramesh Kumar",
  phone: "9876543210",
  area: "chromepet",
  service: "ac-gas-filling",
  source: "hero" as const,
};

const errorsFor = (input: unknown) => {
  const r = leadSchema.safeParse(input);
  return r.success ? {} : r.error.flatten().fieldErrors;
};

describe("leadSchema", () => {
  it("accepts a minimal valid quick enquiry", () => {
    expect(leadSchema.safeParse(valid).success).toBe(true);
  });

  it("accepts a complete booking", () => {
    const r = leadSchema.safeParse({
      ...valid,
      source: "booking",
      email: "ramesh@example.com",
      acType: "split",
      message: "Water dripping from indoor unit",
      preferredDate: todayIST(),
      preferredTime: "morning",
    });
    expect(r.success).toBe(true);
  });

  it.each([
    ["98765 43210", "9876543210"],
    ["+91 98765-43210", "9876543210"],
    ["919876543210", "9876543210"],
    ["09876543210", "9876543210"],
  ])("normalises phone %s -> %s", (input, expected) => {
    const r = leadSchema.safeParse({ ...valid, phone: input });
    expect(r.success && r.data.phone).toBe(expected);
  });

  it.each(["12345", "5876543210", "98765432100", "abcdefghij", ""])("rejects invalid phone %j", (phone) => {
    expect(errorsFor({ ...valid, phone }).phone).toBeDefined();
  });

  it("requires a name with letters only", () => {
    expect(errorsFor({ ...valid, name: "" }).name).toBeDefined();
    expect(errorsFor({ ...valid, name: "<script>" }).name).toBeDefined();
    expect(errorsFor({ ...valid, name: "R. K. O'Neil-Das" }).name).toBeUndefined();
    expect(errorsFor({ ...valid, name: "ரமேஷ்" }).name).toBeUndefined(); // Tamil names allowed
  });

  it("rejects unknown area / service values (e.g. tampered requests)", () => {
    expect(errorsFor({ ...valid, area: "mumbai" }).area).toBeDefined();
    expect(errorsFor({ ...valid, service: "free-ac" }).service).toBeDefined();
    // area is optional (asked in step 2), but if given it must be a known value
    expect(errorsFor({ ...valid, area: "" }).area).toBeUndefined();
    expect(errorsFor({ ...valid, area: undefined }).area).toBeUndefined();
  });

  it("allows empty optional email but rejects a bad one", () => {
    expect(errorsFor({ ...valid, email: "" }).email).toBeUndefined();
    expect(errorsFor({ ...valid, email: "not-an-email" }).email).toBeDefined();
  });

  it("rejects past dates and dates too far ahead", () => {
    expect(errorsFor({ ...valid, preferredDate: "2020-01-01" }).preferredDate).toBeDefined();
    expect(errorsFor({ ...valid, preferredDate: "2099-01-01" }).preferredDate).toBeDefined();
    expect(errorsFor({ ...valid, preferredDate: "15/11/2026" }).preferredDate).toBeDefined();
  });

  it("limits message length", () => {
    expect(errorsFor({ ...valid, message: "x".repeat(501) }).message).toBeDefined();
  });

  it("rejects an unknown source", () => {
    expect(errorsFor({ ...valid, source: "hacker" }).source).toBeDefined();
  });

  it("accepts step 1 with only name, mobile and service", () => {
    expect(leadSchema.safeParse({ ...valid, area: undefined }).success).toBe(true);
  });

  it("caps tracking field lengths", () => {
    expect(leadSchema.safeParse({ ...valid, tracking: { utm_source: "google", page: "/" } }).success).toBe(true);
    expect(leadSchema.safeParse({ ...valid, tracking: { utm_source: "x".repeat(101) } }).success).toBe(false);
  });
});

const step2 = { leadCode: "SSC-20261128-1234", token: "t", name: "Ramesh", service: "ac-gas-filling" };

describe("leadDetailsSchema (step 2)", () => {
  it("accepts a known booking ID with optional area / time", () => {
    expect(leadDetailsSchema.safeParse({ ...step2, area: "tambaram", preferredTime: "morning" }).success).toBe(true);
    expect(leadDetailsSchema.safeParse({ ...step2, area: "", preferredTime: "" }).success).toBe(true);
  });

  it("rejects a malformed booking ID or unknown area", () => {
    expect(leadDetailsSchema.safeParse({ ...step2, leadCode: "1; DROP", area: "tambaram" }).success).toBe(false);
    expect(leadDetailsSchema.safeParse({ ...step2, area: "mumbai" }).success).toBe(false);
  });
});
