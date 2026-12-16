<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-gameya — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-gameya-v1`
- **Display Name**: Gameya Arcade Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `gameyaArcadeOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `gameyaArcadeOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ArcadeGameSession` (PK: `entityId`) — A single play session of Sky Bento Dash, tracking stage progression and player state.
- `CanvasRenderStage` (PK: `entityId`) — A discrete rendering stage within the game canvas loop, corresponding to one of the three side-scroller phases.
- `QualityGateRun` (PK: `entityId`) — A single execution of the quality gate script validating desktop, mobile, and all-clear screenshots.
- `BlueprintRegistryEntry` (PK: `entityId`) — A catalog entry linking a blueprint to ISIC Rev.5 classification and domain metadata.
- `WorkerDeployment` (PK: `entityId`) — A Cloudflare Worker deployment artifact tracking build, deploy, and runtime state.
- `AgentQualityLoop` (PK: `entityId`) — A LangGraph-driven agent loop that iteratively evaluates and improves game quality via the /xrpc endpoint.
