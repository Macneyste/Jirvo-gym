import { describe, expect, it } from "vitest";
import { hasRole, phoneSchema, updateProfileSchema } from "../src";

describe("hasRole", () => {
  it("ranks admin above staff above trainer above member", () => {
    expect(hasRole("admin", "staff")).toBe(true);
    expect(hasRole("staff", "staff")).toBe(true);
    expect(hasRole("trainer", "staff")).toBe(false);
    expect(hasRole("member", "trainer")).toBe(false);
  });
});

describe("phoneSchema", () => {
  it("accepts Somali E.164 numbers", () => {
    expect(phoneSchema.parse(" +252611234567 ")).toBe("+252611234567");
  });
  it("rejects other formats", () => {
    expect(phoneSchema.safeParse("0611234567").success).toBe(false);
  });
});

describe("updateProfileSchema", () => {
  it("accepts a partial update", () => {
    expect(updateProfileSchema.parse({ fullName: "Hodan Ali" })).toEqual({ fullName: "Hodan Ali" });
  });
  it("rejects empty and unknown fields", () => {
    expect(updateProfileSchema.safeParse({}).success).toBe(false);
    expect(updateProfileSchema.safeParse({ role: "admin" }).success).toBe(false);
  });
});
