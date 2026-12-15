export const REPO_FULL_NAME = "cloud-itonami/app-itonami-gameya" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-gameya-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gameyaarcadeontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGameya" as const;
export const ONTOLOGY_DISPLAY_NAME = "Gameya Arcade Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Sky Bento Dash browser arcade game, its Cloudflare Worker deployment, quality-gate pipeline, and agent-driven quality loop." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "WorkerDeployment": "entityId",
  "QualityGateRun": "entityId",
  "AgentQualityLoop": "entityId",
  "CanvasRenderStage": "entityId",
  "BlueprintRegistryEntry": "entityId"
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
  "trigger-agent-loop": {
    "objectType": "AgentQualityLoop",
    "primaryKey": "entityId"
  },
  "deploy-worker-artifact": {
    "objectType": "WorkerDeployment",
    "primaryKey": "entityId"
  },
  "register-blueprint-entry": {
    "objectType": "BlueprintRegistryEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
