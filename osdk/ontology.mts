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
  description: "Common governed interface for cloud-itonami/app-itonami-omikuji under ADR-2608130100 and ADR-0093.",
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

export const objShrine = defineObject({
  apiName: "Shrine",
  displayName: "Jinja (Shrine)",
  pluralDisplayName: "Jinja (Shrine)s",
  description: "A shrine entity that defines a weighted distribution of fortune outcomes. Each shrine can be customized with its own probability weights.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shrineName: str(),
    weightDistribution: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFortuneRecord = defineObject({
  apiName: "FortuneRecord",
  displayName: "Omikuji Result",
  pluralDisplayName: "Omikuji Results",
  description: "A single fortune draw result tied to a shrine and a person. Records are stored locally and persist until reset.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fortuneLabel: str(),
    personIdentifier: str(),
    drawnAt: ts(),
    isTied: bool(),
    shrineId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFortuneWeightEntry = defineObject({
  apiName: "FortuneWeightEntry",
  displayName: "Fortune Weight Entry",
  pluralDisplayName: "Fortune Weight Entrys",
  description: "A single weight entry within a shrine's distribution, mapping a fortune label to its probability weight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fortuneLabel: str(),
    weightValue: int(),
    shrineId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDrawSession = defineObject({
  apiName: "DrawSession",
  displayName: "Draw Session",
  pluralDisplayName: "Draw Sessions",
  description: "Tracks a single fortune-drawing session including rejection sampling attempts and the final outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attemptCount: int(),
    totalWeight: int(),
    startedAt: ts(),
    completedAt: ts(),
    shrineId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLocalStorageSnapshot = defineObject({
  apiName: "LocalStorageSnapshot",
  displayName: "Local Storage Snapshot",
  pluralDisplayName: "Local Storage Snapshots",
  description: "A point-in-time snapshot of the local storage state under key itonami.omikuji.v1, used for persistence and recovery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storageKey: str(),
    snapshotSizeBytes: int(),
    capturedAt: ts(),
    isCorrupted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkShrineHasFortuneRecords = defineLink({
  apiName: "shrineHasFortuneRecords",
  one: {
    object: objShrine,
    metadata: {
      apiName: "shrine",
      displayName: "shrine",
      pluralDisplayName: "shrine",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFortuneRecord,
    metadata: {
      apiName: "fortuneRecords",
      displayName: "fortuneRecords",
      pluralDisplayName: "fortuneRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShrineHasWeightEntries = defineLink({
  apiName: "shrineHasWeightEntries",
  one: {
    object: objShrine,
    metadata: {
      apiName: "shrineViaShrineHasWeightEntries",
      displayName: "shrineViaShrineHasWeightEntries",
      pluralDisplayName: "shrineViaShrineHasWeightEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFortuneWeightEntry,
    metadata: {
      apiName: "weightEntries",
      displayName: "weightEntries",
      pluralDisplayName: "weightEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShrineHasDrawSessions = defineLink({
  apiName: "shrineHasDrawSessions",
  one: {
    object: objShrine,
    metadata: {
      apiName: "shrineViaShrineHasDrawSessions",
      displayName: "shrineViaShrineHasDrawSessions",
      pluralDisplayName: "shrineViaShrineHasDrawSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrawSession,
    metadata: {
      apiName: "drawSessions",
      displayName: "drawSessions",
      pluralDisplayName: "drawSessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDrawSessionProducedFortune = defineLink({
  apiName: "drawSessionProducedFortune",
  one: {
    object: objDrawSession,
    metadata: {
      apiName: "drawSession",
      displayName: "drawSession",
      pluralDisplayName: "drawSession",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFortuneRecord,
    metadata: {
      apiName: "producedFortunes",
      displayName: "producedFortunes",
      pluralDisplayName: "producedFortunes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStorageSnapshotCoversShrines = defineLink({
  apiName: "storageSnapshotCoversShrines",
  one: {
    object: objLocalStorageSnapshot,
    metadata: {
      apiName: "storageSnapshot",
      displayName: "storageSnapshot",
      pluralDisplayName: "storageSnapshot",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShrine,
    metadata: {
      apiName: "coveredShrines",
      displayName: "coveredShrines",
      pluralDisplayName: "coveredShrines",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateShrine = defineCreateObjectAction({
  objectType: objShrine,
  apiName: "create-shrine",
  displayName: "Create Shrine",
  description: "Creates a new shrine with a custom or default weight distribution. If weights are empty, the standard distribution (大吉:16, 吉:35, 中吉:5, 小吉:4, 末吉:6, 凶:30, 大凶:4) is applied.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shrineName: reqStr(),
    weightDistribution: reqStr(),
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
  description: "Updates the weight distribution of an existing shrine. Weights are provided as a JSON map of fortune labels to integer values.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shrineName: reqStr(),
    weightDistribution: reqStr(),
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
  description: "Draws a fortune from a shrine using crypto.getRandomValues with rejection sampling to ensure uniform selection proportional to weights. Enforces one draw per person per shrine per",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fortuneLabel: reqStr(),
    personIdentifier: reqStr(),
    drawnAt: reqTs(),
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
  displayName: "Reset (Untie) Fortune",
  description: "Marks a fortune record as tied (reset), releasing it so the person may draw again from the same shrine.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fortuneLabel: reqStr(),
    personIdentifier: reqStr(),
    drawnAt: reqTs(),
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
  description: "Captures a point-in-time snapshot of the local storage state for persistence and recovery purposes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    storageKey: reqStr(),
    snapshotSizeBytes: reqInt(),
    capturedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
