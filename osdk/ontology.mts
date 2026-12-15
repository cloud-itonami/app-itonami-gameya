import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-gameya under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objArcadeGameSession = defineObject({
  apiName: "ArcadeGameSession",
  displayName: "Arcade Game Session",
  pluralDisplayName: "Arcade Game Sessions",
  description: "A single play-through of Sky Bento Dash, tracking stage progression and scoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionIdentifier: str(),
    currentStage: int(),
    bentoCollected: int(),
    masksDodged: int(),
    scoreValue: dbl(),
    isSessionActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerDeployment = defineObject({
  apiName: "WorkerDeployment",
  displayName: "Worker Deployment",
  pluralDisplayName: "Worker Deployments",
  description: "A Cloudflare Worker deployment artifact serving the gameya application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentIdentifier: str(),
    workerName: str(),
    entryPointPath: str(),
    isDeployed: bool(),
    deployedAt: ts(),
    bundleSizeBytes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityGateRun = defineObject({
  apiName: "QualityGateRun",
  displayName: "Quality Gate Run",
  pluralDisplayName: "Quality Gate Runs",
  description: "A single execution of the quality-gate pipeline for the gameya application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runIdentifier: str(),
    gateStatus: str(),
    desktopScreenshotPath: str(),
    mobileScreenshotPath: str(),
    allClearScreenshotPath: str(),
    summaryJsonPath: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgentQualityLoop = defineObject({
  apiName: "AgentQualityLoop",
  displayName: "Agent Quality Loop",
  pluralDisplayName: "Agent Quality Loops",
  description: "A LangGraph-driven agent loop that iteratively improves game quality via the /xrpc/ endpoint.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    loopIdentifier: str(),
    iterationCount: int(),
    maxIterations: int(),
    isLoopComplete: bool(),
    lastPayloadHash: str(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCanvasRenderStage = defineObject({
  apiName: "CanvasRenderStage",
  displayName: "Canvas Render Stage",
  pluralDisplayName: "Canvas Render Stages",
  description: "A stage in the three-stage side-scroller canvas rendering loop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stageIdentifier: str(),
    stageNumber: int(),
    stageName: str(),
    isStageUnlocked: bool(),
    canvasLoopFrameCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintRegistryEntry = defineObject({
  apiName: "BlueprintRegistryEntry",
  displayName: "Blueprint Registry Entry",
  pluralDisplayName: "Blueprint Registry Entrys",
  description: "A registry entry in the itonami blueprint system classifying the gameya application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintIdentifier: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    domainCategory: str(),
    sourceRevision: str(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionBelongsToDeployment = defineLink({
  apiName: "sessionBelongsToDeployment",
  one: {
    object: objArcadeGameSession,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerDeployment,
    metadata: {
      apiName: "deployment",
      displayName: "deployment",
      pluralDisplayName: "deployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploymentHasQualityGate = defineLink({
  apiName: "deploymentHasQualityGate",
  one: {
    object: objWorkerDeployment,
    metadata: {
      apiName: "qualityGateRuns",
      displayName: "qualityGateRuns",
      pluralDisplayName: "qualityGateRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityGateRun,
    metadata: {
      apiName: "deployment",
      displayName: "deployment",
      pluralDisplayName: "deployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQualityGateTriggersAgentLoop = defineLink({
  apiName: "qualityGateTriggersAgentLoop",
  one: {
    object: objQualityGateRun,
    metadata: {
      apiName: "agentLoops",
      displayName: "agentLoops",
      pluralDisplayName: "agentLoops",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAgentQualityLoop,
    metadata: {
      apiName: "qualityGateRun",
      displayName: "qualityGateRun",
      pluralDisplayName: "qualityGateRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploymentContainsStage = defineLink({
  apiName: "deploymentContainsStage",
  one: {
    object: objWorkerDeployment,
    metadata: {
      apiName: "renderStages",
      displayName: "renderStages",
      pluralDisplayName: "renderStages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCanvasRenderStage,
    metadata: {
      apiName: "deployment",
      displayName: "deployment",
      pluralDisplayName: "deployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlueprintCoversDeployment = defineLink({
  apiName: "blueprintCoversDeployment",
  one: {
    object: objBlueprintRegistryEntry,
    metadata: {
      apiName: "coveredDeployments",
      displayName: "coveredDeployments",
      pluralDisplayName: "coveredDeployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerDeployment,
    metadata: {
      apiName: "blueprintEntry",
      displayName: "blueprintEntry",
      pluralDisplayName: "blueprintEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionStartGameyaSession = defineCreateObjectAction({
  objectType: objArcadeGameSession,
  apiName: "start-gameya-session",
  displayName: "Start Gameya Session",
  description: "Initiates a new play-through of Sky Bento Dash, creating a session record and setting the initial stage to 1.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionIdentifier: reqStr(),
    currentStage: reqInt(),
    bentoCollected: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCanvasStage = defineCreateObjectAction({
  objectType: objCanvasRenderStage,
  apiName: "advance-canvas-stage",
  displayName: "Advance Canvas Stage",
  description: "Progresses to the next stage in the three-stage side-scroller, unlocking the subsequent stage if the current one is cleared.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stageIdentifier: reqStr(),
    stageNumber: reqInt(),
    stageName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteQualityGate = defineCreateObjectAction({
  objectType: objQualityGateRun,
  apiName: "execute-quality-gate",
  displayName: "Execute Quality Gate",
  description: "Runs the quality-gate.mjs script to capture desktop, mobile, and all-clear screenshots and produce a summary JSON.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runIdentifier: reqStr(),
    gateStatus: reqStr(),
    desktopScreenshotPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerAgentLoop = defineCreateObjectAction({
  objectType: objAgentQualityLoop,
  apiName: "trigger-agent-loop",
  displayName: "Trigger Agent Loop",
  description: "Initiates a LangGraph agent-driven quality improvement loop via the /xrpc/ endpoint.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    loopIdentifier: reqStr(),
    iterationCount: reqInt(),
    maxIterations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployWorkerArtifact = defineCreateObjectAction({
  objectType: objWorkerDeployment,
  apiName: "deploy-worker-artifact",
  displayName: "Deploy Worker Artifact",
  description: "Pushes the app.ts bundle to Cloudflare Workers, updating the deployment record with the new bundle size and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentIdentifier: reqStr(),
    workerName: reqStr(),
    entryPointPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterBlueprintEntry = defineCreateObjectAction({
  objectType: objBlueprintRegistryEntry,
  apiName: "register-blueprint-entry",
  displayName: "Register Blueprint Entry",
  description: "Registers or updates a blueprint entry in the itonami registry with ISIC Rev.5 classification and domain metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintIdentifier: reqStr(),
    blueprintName: reqStr(),
    isicRev5Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
