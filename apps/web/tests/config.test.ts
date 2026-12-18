import { describe, expect, it } from "vitest";
import nextConfig from "../next.config";

describe("@campusbase/web", () => {
  it("enables React strict mode in Next.js config", () => {
    expect(nextConfig.reactStrictMode).toBe(true);
  });
});
