<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-omikuji — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-omikuji-v1`
- **Display Name**: Omikuji Shrine Fortune
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `omikujiShrineFortuneToRepositoryAnchor` -> `gov.RepositoryAnchor`, `omikujiShrineFortuneToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `Shrine` (PK: `entityId`) — A shrine that holds a set of fortune weights and serves as the origin of drawn fortunes.
- `FortuneRecord` (PK: `entityId`) — A single fortune draw result tied to a shrine and a draw session.
- `DrawSession` (PK: `entityId`) — A session representing a single fortune-drawing event, enforcing one-draw-per-day semantics.
- `FortuneWeightEntry` (PK: `entityId`) — A single weight entry mapping a fortune label to its probability weight within a shrine.
- `LocalStorageSnapshot` (PK: `entityId`) — A point-in-time capture of the device-local storage state used for persistence and recovery.
