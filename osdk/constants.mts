export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0123" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-012-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.citrusorchardoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0123" as const;
export const ONTOLOGY_DISPLAY_NAME = "Citrus Orchard Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing citrus orchard blocks, field operations, supply procurement, and governance decisions under an itonami actor pattern for ISIC Rev. 4 0123 (Growing of citrus fruits)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/citrus-orchard-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OrchardBlock": "blockId",
  "FieldOperation": "operationId",
  "SupplyProcurement": "procurementId",
  "GovernorDecision": "decisionId",
  "CitrusTree": "treeId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "register-orchard-block": {
    "objectType": "OrchardBlock",
    "primaryKey": "blockId"
  },
  "schedule-field-operation": {
    "objectType": "FieldOperation",
    "primaryKey": "operationId"
  },
  "submit-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "approve-supply-procurement": {
    "objectType": "SupplyProcurement",
    "primaryKey": "procurementId"
  },
  "update-tree-health-status": {
    "objectType": "CitrusTree",
    "primaryKey": "treeId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
