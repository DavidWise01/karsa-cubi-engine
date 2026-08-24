# CUBIS Runtime · ACI Containment Tether

Date: 2026-08-24

Canonical gate:
- Repository: `DavidWise01/aci`
- Branch: `main`
- Commit: `0c2a51d0cd48bd49375825b95a0b18879680bda9`
- Browser gate: `https://davidwise01.github.io/aci/containment/gate.js`

Runtime tether:
- Repository: `DavidWise01/karsa-cubi-engine`
- Entry point: `cubi.html`
- Adapter: `containment.js`
- Profile: `CUBIS`
- Boundary: 6 logical faces
- Witnesses: 3
- Approvals required: 2
- Boot quorum: 3 present / 2 approve / 1 dissent
- Runtime policy: fail closed

Guarded runtime actions:
- seedCubi
- propagate
- addShadow
- revealShadow

Test results:

```text
ACI browser gate:
PASS plasma blocked before containment
PASS 3 witnesses / 2 approvals verifies
PASS CUBIS happy path
PASS runtime tamper quenches
PASS ledger tamper detected
RESULT 5/5

CUBIS tether:
PASS blocked before containment
PASS active after six-face containment + witness verification
PASS runtime guard after activation
PASS quench on quorum loss
```

Invariant:

```text
CONTAINMENT
  -> 6-face boundary
  -> 3 witnesses
  -> >=2 approvals
  -> SHA-256 seal
  -> PLASMA_ARMED
  -> PLASMA_ACTIVE
  -> Cubi runtime actions
```

If the canonical ACI gate is unavailable, the CUBIS runtime does not energize.
