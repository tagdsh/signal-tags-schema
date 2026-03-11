# Hyperledger FireFly -> Signal Tags Mapping Reference

FireFly is an orchestration layer for multiparty workflows. It emits ordered events and coordinates off-chain and on-chain data. Signal Tags validates and normalizes FireFly-produced events against open schemas.

## FireFly -> Signal Tags Integration Model

1. FireFly as event producer
   FireFly emits -> Signal Tags OSS validates -> Cloud enforces

2. Event mapping table:

| FireFly Concept | FireFly Field | Signal Tags Field |
|---|---|---|
| Message reference | message.id | metadata.fireflyMessageId |
| Transaction reference | tx.id | metadata.fireflyTxId |
| Namespace (org context) | namespace | organizationId (mapped) |
| Data type / definition | datatype.name | eventType (mapped by convention) |
| Topic | topic | bizStep (optional) |
| Confirmed timestamp | confirmed | occurredAt |

3. Conformance contract:
"A FireFly-produced event satisfies Signal Tags conformance if, after mapping, it produces a valid TraceEvent document per trace-event.schema.json. A conformance test fixture is provided in fixtures/v0.1/ for this purpose."

4. What FireFly provides vs. what Signal Tags provides:

| FireFly provides | Signal Tags provides |
|---|---|
| Event ordering | Schema validity |
| Multiparty coordination | State transition correctness |
| Off-chain/on-chain routing | Deterministic verification proof |
| Message delivery | Audit-compatible event record |

FireFly is an optional event transport. Signal Tags verification is independent of whether FireFly was used to produce the event.
