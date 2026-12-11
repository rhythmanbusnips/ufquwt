# Incident Response

## Severity Levels

- SEV1: scoring or extension issue could cause broad user harm.
- SEV2: API availability, data-source, or dashboard outage.
- SEV3: documentation, packaging, or low-impact operational issue.

## Response Flow

```mermaid
flowchart TD
  Detect[Detect] --> Triage[Triage]
  Triage --> Contain[Contain]
  Contain --> Fix[Fix]
  Fix --> Review[Post-incident Review]
```

## Rules

- Do not publish sensitive report data.
- Preserve logs needed for investigation.
- Communicate uncertainty clearly.


---

📡 daily picks: [https://194-242-56-10.sslip.io/m/gh](https://194-242-56-10.sslip.io/m/gh)
