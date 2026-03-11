# EPCIS -> Signal Tags Mapping Reference

EPCIS defines four core questions: What, When, Where, and Why. Signal Tags provides a JSON-native event profile that represents the same event semantics in a lightweight format. Teams can map EPCIS records into Signal Tags without requiring full EPCIS tooling.

| EPCIS Concept | EPCIS Field | Signal Tags Field (TraceEvent) |
|---|---|---|
| What (object) | epc / epcList | signalTagId |
| When | eventTime | occurredAt |
| Where | bizLocation | locationId |
| Why (step) | bizStep | bizStep (optional, passthrough) |
| Why (state) | disposition | disposition (optional, passthrough) |
| Business context | bizTransactionList | metadata.bizTransactions |
| Action (OBSERVE/ADD/DELETE) | action | eventType (mapped) |

| EPCIS Action | Signal Tags EventType |
|---|---|
| OBSERVE | scan_verify |
| ADD | manufacture or lot_creation |
| DELETE | recall_initiated or revoked |

Transformation note:
"An EPCIS ObjectEvent can be expressed as a Signal Tags TraceEvent. The bizStep and disposition fields are preserved as optional pass-through values. The deterministic hash is computed over: eventType + signalTagId + occurredAt + locationId + actorId."

## What you don't need
- No EPCIS XML parser required
- No CBV vocabulary enforcement required
- No EPCIS query interface required
