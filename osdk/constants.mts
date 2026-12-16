export const REPO_FULL_NAME = "cloud-itonami/app-itonami-gameya" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-gameya-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gameyaarcadeontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGameya" as const;
export const ONTOLOGY_DISPLAY_NAME = "Gameya Arcade Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Sky Bento Dash browser arcade game pipeline — sessions, canvas render stages, quality gate runs, blueprint registry entries, worker deployments, and agent quality loops." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "gameyaArcadeOntologyToRepositoryAnchor",
    "fromObject": "ArcadeGameSession",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "gameyaArcadeOntologyToCanonicalParent",
    "fromObject": "ArcadeGameSession",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/gameya-arcade-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ArcadeGameSession": "entityId",
  "CanvasRenderStage": "entityId",
  "QualityGateRun": "entityId",
  "BlueprintRegistryEntry": "entityId",
  "WorkerDeployment": "entityId",
  "AgentQualityLoop": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "start-gameya-session": {
    "objectType": "ArcadeGameSession",
    "primaryKey": "entityId"
  },
  "advance-canvas-stage": {
    "objectType": "CanvasRenderStage",
    "primaryKey": "entityId"
  },
  "execute-quality-gate": {
    "objectType": "QualityGateRun",
    "primaryKey": "entityId"
  },
  "register-blueprint-entry": {
    "objectType": "BlueprintRegistryEntry",
    "primaryKey": "entityId"
  },
  "deploy-worker-artifact": {
    "objectType": "WorkerDeployment",
    "primaryKey": "entityId"
  },
  "trigger-agent-loop": {
    "objectType": "AgentQualityLoop",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
