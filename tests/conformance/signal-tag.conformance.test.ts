import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import Ajv from "ajv";
import addFormats from "ajv-formats";

const rootDir = path.resolve(__dirname, "../..");
const schema = JSON.parse(
  fs.readFileSync(path.join(rootDir, "schemas/v0.1/signal-tag.schema.json"), "utf8")
);
const fixture = JSON.parse(
  fs.readFileSync(path.join(rootDir, "fixtures/v0.1/signal-tag.example.json"), "utf8")
);

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(schema);

describe("signal-tag schema conformance", () => {
  it("passes the valid fixture", () => {
    expect(validate(fixture)).toBe(true);
  });

  it("fails when required field status is missing", () => {
    const invalid = {
      id: "st_missing_status",
      productId: "prod_example_001",
      organizationId: "org_example",
      createdAt: "2026-02-25T10:00:00.000Z"
    };

    expect(validate(invalid)).toBe(false);
    const message = ajv.errorsText(validate.errors);
    expect(message).toContain("must have required property 'status'");
  });

  it("fails for an invalid status enum value", () => {
    const invalid = {
      id: "st_invalid_status",
      status: "unknown_status",
      productId: "prod_example_001",
      organizationId: "org_example",
      createdAt: "2026-02-25T10:00:00.000Z"
    };

    expect(validate(invalid)).toBe(false);
  });

  it("passes for a valid minimal object", () => {
    const minimal = {
      id: "st_minimal",
      status: "verified",
      productId: "prod_example_001",
      organizationId: "org_example",
      createdAt: "2026-02-25T10:00:00.000Z"
    };

    expect(validate(minimal)).toBe(true);
  });

  it("passes recalled status without revokedAt", () => {
    const valid = {
      id: "st_recalled",
      status: "recalled",
      productId: "prod_example_001",
      organizationId: "org_example",
      createdAt: "2026-02-25T10:00:00.000Z"
    };

    expect(validate(valid)).toBe(true);
  });
});
