import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objArcadeGameSession = defineObject({
  apiName: "ArcadeGameSession",
  displayName: "Arcade Game Session",
  pluralDisplayName: "Arcade Game Sessions",
  description: "A single play session of Sky Bento Dash, tracking stage progression and player state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionName: str(),
    startedAt: ts(),
    currentStage: int(),
    score: int(),
    isCompleted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCanvasRenderStage = defineObject({
  apiName: "CanvasRenderStage",
  displayName: "Canvas Render Stage",
  pluralDisplayName: "Canvas Render Stages",
  description: "A discrete rendering stage within the game canvas loop, corresponding to one of the three side-scroller phases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stageIndex: int(),
    stageLabel: str(),
    renderedAt: ts(),
    isRenderComplete: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityGateRun = defineObject({
  apiName: "QualityGateRun",
  displayName: "Quality Gate Run",
  pluralDisplayName: "Quality Gate Runs",
  description: "A single execution of the quality gate script validating desktop, mobile, and all-clear screenshots.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runTimestamp: ts(),
    desktopScore: dbl(),
    mobileScore: dbl(),
    allClearScore: dbl(),
    passed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintRegistryEntry = defineObject({
  apiName: "BlueprintRegistryEntry",
  displayName: "Blueprint Registry Entry",
  pluralDisplayName: "Blueprint Registry Entrys",
  description: "A catalog entry linking a blueprint to ISIC Rev.5 classification and domain metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerDeployment = defineObject({
  apiName: "WorkerDeployment",
  displayName: "Worker Deployment",
  pluralDisplayName: "Worker Deployments",
  description: "A Cloudflare Worker deployment artifact tracking build, deploy, and runtime state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentName: str(),
    deployedAt: ts(),
    entrypointPath: str(),
    isLive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgentQualityLoop = defineObject({
  apiName: "AgentQualityLoop",
  displayName: "Agent Quality Loop",
  pluralDisplayName: "Agent Quality Loops",
  description: "A LangGraph-driven agent loop that iteratively evaluates and improves game quality via the /xrpc endpoint.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    loopStartedAt: ts(),
    iterationCount: int(),
    maxIterations: int(),
    isConverged: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionHasRenderStage = defineLink({
  apiName: "sessionHasRenderStage",
  one: {
    object: objArcadeGameSession,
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
      apiName: "parentSession",
      displayName: "parentSession",
      pluralDisplayName: "parentSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionTriggersQualityGate = defineLink({
  apiName: "sessionTriggersQualityGate",
  one: {
    object: objArcadeGameSession,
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
      apiName: "sourceSession",
      displayName: "sourceSession",
      pluralDisplayName: "sourceSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQualityGateValidatesDeployment = defineLink({
  apiName: "qualityGateValidatesDeployment",
  one: {
    object: objQualityGateRun,
    metadata: {
      apiName: "validatedDeployments",
      displayName: "validatedDeployments",
      pluralDisplayName: "validatedDeployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerDeployment,
    metadata: {
      apiName: "validatingRun",
      displayName: "validatingRun",
      pluralDisplayName: "validatingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploymentHostsAgentLoop = defineLink({
  apiName: "deploymentHostsAgentLoop",
  one: {
    object: objWorkerDeployment,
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
      apiName: "hostingDeployment",
      displayName: "hostingDeployment",
      pluralDisplayName: "hostingDeployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlueprintEntryCoversDeployment = defineLink({
  apiName: "blueprintEntryCoversDeployment",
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
      apiName: "coveringEntry",
      displayName: "coveringEntry",
      pluralDisplayName: "coveringEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "gameyaArcadeOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "gameyaArcadeOntologyGovernedRecords",
      displayName: "gameyaArcadeOntologyGovernedRecords",
      pluralDisplayName: "gameyaArcadeOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArcadeGameSession,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "gameyaArcadeOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "gameyaArcadeOntologyDomainItems",
      displayName: "gameyaArcadeOntologyDomainItems",
      pluralDisplayName: "gameyaArcadeOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArcadeGameSession,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionStartGameyaSession = defineCreateObjectAction({
  objectType: objArcadeGameSession,
  apiName: "start-gameya-session",
  displayName: "Start Gameya Session",
  description: "Creates and initiates a new Sky Bento Dash play session, setting currentStage to 0 and isCompleted to false.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionName: reqStr(),
    startedAt: reqTs(),
    currentStage: reqInt(),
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
  description: "Marks the next render stage as complete and increments the parent session's currentStage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stageIndex: reqInt(),
    stageLabel: reqStr(),
    renderedAt: reqTs(),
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
  description: "Runs the quality gate script against desktop, mobile, and all-clear screenshots, recording scores and pass/fail status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runTimestamp: reqTs(),
    desktopScore: reqDbl(),
    mobileScore: reqDbl(),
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
  description: "Adds a new blueprint to the registry catalog with ISIC Rev.5 classification and domain metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    isicRev5Code: reqStr(),
    domainSlug: reqStr(),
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
  description: "Pushes a new worker build to Cloudflare Workers, setting isLive to true and recording the deployment timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentName: reqStr(),
    deployedAt: reqTs(),
    entrypointPath: reqStr(),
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
  description: "Initiates a LangGraph agent quality loop via the /xrpc endpoint, starting iteration tracking and validation digest computation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    loopStartedAt: reqTs(),
    iterationCount: reqInt(),
    maxIterations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
