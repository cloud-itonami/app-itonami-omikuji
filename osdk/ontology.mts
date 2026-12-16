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

export const objShrine = defineObject({
  apiName: "Shrine",
  displayName: "Shrine",
  pluralDisplayName: "Shrines",
  description: "A shrine that holds a set of fortune weights and serves as the origin of drawn fortunes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shrineName: str(),
    weightsJson: str(),
    isActive: bool(),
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

export const objFortuneRecord = defineObject({
  apiName: "FortuneRecord",
  displayName: "Fortune Record",
  pluralDisplayName: "Fortune Records",
  description: "A single fortune draw result tied to a shrine and a draw session.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fortuneLabel: str(),
    drawnAt: ts(),
    isReset: bool(),
    resetAt: ts(),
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

export const objDrawSession = defineObject({
  apiName: "DrawSession",
  displayName: "Draw Session",
  pluralDisplayName: "Draw Sessions",
  description: "A session representing a single fortune-drawing event, enforcing one-draw-per-day semantics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionDate: str(),
    drawCount: int(),
    startedAt: ts(),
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

export const objFortuneWeightEntry = defineObject({
  apiName: "FortuneWeightEntry",
  displayName: "Fortune Weight Entry",
  pluralDisplayName: "Fortune Weight Entrys",
  description: "A single weight entry mapping a fortune label to its probability weight within a shrine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fortuneLabel: str(),
    weightValue: int(),
    isDefault: bool(),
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

export const objLocalStorageSnapshot = defineObject({
  apiName: "LocalStorageSnapshot",
  displayName: "Local Storage Snapshot",
  pluralDisplayName: "Local Storage Snapshots",
  description: "A point-in-time capture of the device-local storage state used for persistence and recovery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storageKey: str(),
    snapshotPayload: str(),
    capturedAt: ts(),
    isCorrupt: bool(),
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

export const linkShrineFortuneRecords = defineLink({
  apiName: "shrineFortuneRecords",
  one: {
    object: objShrine,
    metadata: {
      apiName: "fortuneRecords",
      displayName: "fortuneRecords",
      pluralDisplayName: "fortuneRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFortuneRecord,
    metadata: {
      apiName: "shrine",
      displayName: "shrine",
      pluralDisplayName: "shrine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShrineWeightEntries = defineLink({
  apiName: "shrineWeightEntries",
  one: {
    object: objShrine,
    metadata: {
      apiName: "weightEntries",
      displayName: "weightEntries",
      pluralDisplayName: "weightEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFortuneWeightEntry,
    metadata: {
      apiName: "shrine",
      displayName: "shrine",
      pluralDisplayName: "shrine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDrawSessionFortuneRecords = defineLink({
  apiName: "drawSessionFortuneRecords",
  one: {
    object: objDrawSession,
    metadata: {
      apiName: "fortuneRecords",
      displayName: "fortuneRecords",
      pluralDisplayName: "fortuneRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFortuneRecord,
    metadata: {
      apiName: "drawSession",
      displayName: "drawSession",
      pluralDisplayName: "drawSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshotShrineRecords = defineLink({
  apiName: "snapshotShrineRecords",
  one: {
    object: objLocalStorageSnapshot,
    metadata: {
      apiName: "shrineRecords",
      displayName: "shrineRecords",
      pluralDisplayName: "shrineRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShrine,
    metadata: {
      apiName: "snapshot",
      displayName: "snapshot",
      pluralDisplayName: "snapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "omikujiShrineFortuneToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "omikujiShrineFortuneGovernedRecords",
      displayName: "omikujiShrineFortuneGovernedRecords",
      pluralDisplayName: "omikujiShrineFortuneGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShrine,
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
  apiName: "omikujiShrineFortuneToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "omikujiShrineFortuneDomainItems",
      displayName: "omikujiShrineFortuneDomainItems",
      pluralDisplayName: "omikujiShrineFortuneDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShrine,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateShrine = defineCreateObjectAction({
  objectType: objShrine,
  apiName: "create-shrine",
  displayName: "Create Shrine",
  description: "Creates a new shrine with a name and optional custom fortune weights; defaults to standard weights if none provided.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shrineName: reqStr(),
    weightsJson: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateShrineWeights = defineCreateObjectAction({
  objectType: objShrine,
  apiName: "update-shrine-weights",
  displayName: "Update Shrine Weights",
  description: "Updates the fortune weight distribution for an existing shrine.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shrineName: reqStr(),
    weightsJson: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDrawFortune = defineCreateObjectAction({
  objectType: objFortuneRecord,
  apiName: "draw-fortune",
  displayName: "Draw Fortune",
  description: "Draws a fortune from a shrine using cryptographically secure random selection weighted by shrine entries; enforces one draw per shrine per day.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fortuneLabel: reqStr(),
    drawnAt: reqTs(),
    isReset: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResetFortune = defineCreateObjectAction({
  objectType: objFortuneRecord,
  apiName: "reset-fortune",
  displayName: "Reset Fortune",
  description: "Marks a fortune record as reset (tied off), allowing the user to draw again from the same shrine.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fortuneLabel: reqStr(),
    drawnAt: reqTs(),
    isReset: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureStorageSnapshot = defineCreateObjectAction({
  objectType: objLocalStorageSnapshot,
  apiName: "capture-storage-snapshot",
  displayName: "Capture Storage Snapshot",
  description: "Captures the current device-local storage state into a snapshot record for persistence and recovery.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    storageKey: reqStr(),
    snapshotPayload: reqStr(),
    capturedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
