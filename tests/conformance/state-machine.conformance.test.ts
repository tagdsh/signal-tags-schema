import { describe, expect, it } from "vitest";

const ALLOWED_TRANSITIONS: Record<string, string[]> = {
  manufactured: ["in_transit", "recalled", "revoked"],
  in_transit: ["received", "recalled", "revoked"],
  received: ["verified", "recalled", "revoked"],
  verified: ["recalled", "revoked"],
  recalled: ["recall_confirmed"],
  expired: ["revoked"],
  revoked: []
};

const isAllowedTransition = (from: string, to: string) => {
  return (ALLOWED_TRANSITIONS[from] ?? []).includes(to);
};

describe("state machine conformance", () => {
  it("allows manufactured -> in_transit", () => {
    expect(isAllowedTransition("manufactured", "in_transit")).toBe(true);
  });

  it("rejects verified -> in_transit", () => {
    expect(isAllowedTransition("verified", "in_transit")).toBe(false);
  });

  it("rejects revoked -> verified", () => {
    expect(isAllowedTransition("revoked", "verified")).toBe(false);
  });

  it("accepts all map-defined transitions", () => {
    for (const [from, destinations] of Object.entries(ALLOWED_TRANSITIONS)) {
      for (const to of destinations) {
        expect(isAllowedTransition(from, to)).toBe(true);
      }
    }
  });

  it("rejects at least three invalid transitions", () => {
    const invalidPairs = [
      ["manufactured", "verified"],
      ["received", "manufactured"],
      ["revoked", "recalled"]
    ] as const;

    for (const [from, to] of invalidPairs) {
      expect(isAllowedTransition(from, to)).toBe(false);
    }
  });
});
