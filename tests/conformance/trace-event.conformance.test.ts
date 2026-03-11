import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import Ajv from "ajv";
import addFormats from "ajv-formats";

const rootDir = path.resolve(__dirname, "../..");
const schema = JSON.parse(
  fs.readFileSync(path.join(rootDir, "schemas/v0.1/trace-event.schema.json"), "utf8")
);
const fixture = JSON.parse(
  fs.readFileSync(path.join(rootDir, "fixtures/v0.1/trace-event.example.json"), "utf8")
);

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(schema);

describe("trace-event schema conformance", () => {
  it("passes the valid fixture", () => {
    expect(validate(fixture)).toBe(true);
  });

  it("fails when eventType is missing", () => {
    const invalid = {
      id: "te_missing_event_type",
      signalTagId: "st_example_001",
      actorId: "user_example",
      occurredAt: "2026-02-25T10:15:00.000Z",
      locationId: "loc_example_001"
    };

    expect(validate(invalid)).toBe(false);
  });

  it("fails for an invalid eventType value", () => {
    const invalid = {
      id: "te_invalid_event_type",
      eventType: "invalid_event",
      signalTagId: "st_example_001",
      actorId: "user_example",
      occurredAt: "2026-02-25T10:15:00.000Z",
      locationId: "loc_example_001"
    };

    expect(validate(invalid)).toBe(false);
  });

  it("passes with EPCIS bizStep populated", () => {
    const valid = {
      id: "te_bizstep",
      eventType: "custody_transfer",
      signalTagId: "st_example_001",
      actorId: "user_example",
      occurredAt: "2026-02-25T10:20:00.000Z",
      locationId: "loc_example_001",
      bizStep: "urn:epcglobal:cbv:bizstep:shipping"
    };

    expect(validate(valid)).toBe(true);
  });

  it("fails when locationId is missing", () => {
    const invalid = {
      id: "te_missing_location",
      eventType: "scan_verify",
      signalTagId: "st_example_001",
      actorId: "user_example",
      occurredAt: "2026-02-25T10:20:00.000Z"
    };

    expect(validate(invalid)).toBe(false);
  });

  it("passes when locationId is unknown", () => {
    const valid = {
      id: "te_unknown_location",
      eventType: "scan_verify",
      signalTagId: "st_example_001",
      actorId: "user_example",
      occurredAt: "2026-02-25T10:20:00.000Z",
      locationId: "unknown"
    };

    expect(validate(valid)).toBe(true);
  });
});
