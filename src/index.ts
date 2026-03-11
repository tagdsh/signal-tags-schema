// @betterdata/signal-tags-schema - main export
// Re-exports schema paths and typed interfaces.
// Schemas are also directly importable from schemas/v0.1/*.schema.json

export const SCHEMA_VERSION = "0.1" as const;

export type SchemaVersion = typeof SCHEMA_VERSION;

// Typed interfaces mirroring the JSON schemas (source of truth is the .schema.json files)

/** Minimal status values for a SignalTag lifecycle */
export type SignalTagStatus =
  | "manufactured"
  | "in_transit"
  | "received"
  | "verified"
  | "recalled"
  | "expired"
  | "revoked";

/** Minimal event types for a TraceEvent */
export type TraceEventType =
  | "manufacture"
  | "custody_transfer"
  | "scan_verify"
  | "lot_creation"
  | "batch_creation"
  | "recall_initiated"
  | "recall_confirmed"
  | "expiry_flagged";
