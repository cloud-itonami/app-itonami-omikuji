export const REPO_FULL_NAME = "cloud-itonami/app-itonami-omikuji" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-omikuji-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.omikujishrinefortune" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOmikuji" as const;
export const ONTOLOGY_DISPLAY_NAME = "Omikuji Shrine Fortune Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for a local-only shrine fortune-drawing application where users create shrines with weighted outcome distributions, draw fortunes, and reset (untie) them." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/omikuji-shrine-fortune-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Shrine": "entityId",
  "FortuneRecord": "entityId",
  "FortuneWeightEntry": "entityId",
  "DrawSession": "entityId",
  "LocalStorageSnapshot": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-shrine": {
    "objectType": "Shrine",
    "primaryKey": "entityId"
  },
  "update-shrine-weights": {
    "objectType": "Shrine",
    "primaryKey": "entityId"
  },
  "draw-fortune": {
    "objectType": "FortuneRecord",
    "primaryKey": "entityId"
  },
  "reset-fortune": {
    "objectType": "FortuneRecord",
    "primaryKey": "entityId"
  },
  "capture-storage-snapshot": {
    "objectType": "LocalStorageSnapshot",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
