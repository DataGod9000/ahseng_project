import { afterEach, describe, expect, it, vi } from "vitest";
import { env } from "@/lib/env";

afterEach(() => vi.unstubAllEnvs());

describe("env", () => {
  it("names the invalid variable without echoing its value", () => {
    vi.stubEnv("DATABASE_URL", "mysql://user:s3cret@host/db");
    expect(() => env()).toThrow(/DATABASE_URL/);
    expect(() => env()).not.toThrow(/s3cret/);
  });

  it("accepts a PostgreSQL URL", () => {
    vi.stubEnv("DATABASE_URL", "postgresql://u:p@localhost:5433/wedding");
    expect(env().DATABASE_URL).toContain("5433");
  });
});
