# @betterdata/signal-tags-schema

Open JSON Schema library for product identity and traceability events in supply chains.

![npm](https://img.shields.io/npm/v/@betterdata/signal-tags-schema) ![license](https://img.shields.io/badge/license-Apache--2.0-blue) ![ci](https://github.com/betterdataco/bd-forge-main/actions/workflows/ci-quality-gate.yml/badge.svg)

## Install

```bash
npm install @betterdata/signal-tags-schema@beta
```

## What's included

| Path | Contents |
|---|---|
| `schemas/v0.1/*.schema.json` | 4 JSON Schema draft-07 files |
| `fixtures/v0.1/*.json` | Example fixtures for each schema |
| `adapters/` | EPCIS and FireFly mapping reference docs |
| `dist/` | Compiled TypeScript exports and type definitions |

## Quick validation example

```js
const Ajv = require("ajv");
const schema = require("@betterdata/signal-tags-schema/schemas/v0.1/signal-tag.schema.json");
const ajv = new Ajv();
const validate = ajv.compile(schema);
const payload = { id: "st_demo_001", status: "manufactured", productId: "prod_demo", organizationId: "org_demo", createdAt: "2026-02-25T10:00:00.000Z" };
const valid = validate(payload);
if (!valid) console.error(validate.errors);
else console.log("valid signal tag");
```

## Schemas

- `signal-tag.schema.json`: Canonical product instance identity and lifecycle state.
- `trace-event.schema.json`: Verifiable lifecycle and custody events for a SignalTag.
- `product-identifier.schema.json`: Product keys (GTIN/SKU/custom) scoped to organization.
- `lot.schema.json`: Optional lot-level metadata and expiry linkage.

## State machine

| From | Allowed transitions |
|------|-------------------|
| manufactured | in_transit, recalled, revoked |
| in_transit | received, recalled, revoked |
| received | verified, recalled, revoked |
| verified | recalled, revoked |
| recalled | (terminal) |
| expired | revoked |
| revoked | (terminal) |

## Standards alignment

- EPCIS: metadata mapping documented in `adapters/epcis-mapping.md`.
- FireFly: event mapping documented in `adapters/firefly-mapping.md`.
- TTF: lifecycle semantics alignment only (no token runtime).

## Not a blockchain product

Signal Tags does not run a distributed ledger. It does not require wallets or key ceremony UX. It does not implement token transfer, tokenomics, or market primitives.

## What this package is NOT

- No hosted infrastructure (see Signal Tags Cloud for managed verify API)
- No Prisma dependency
- No app runtime dependency
- No proprietary imports

## License

Apache-2.0

## Part of Better Data

Signal Tags is part of Better Data. See https://betterdata.co for platform context and the hosted Signal Tags Cloud verify endpoint.
