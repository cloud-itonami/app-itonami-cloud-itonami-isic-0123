import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objOrchardBlock = defineObject({
  apiName: "OrchardBlock",
  displayName: "Orchard Block",
  pluralDisplayName: "Orchard Blocks",
  description: "A physical block or section of a citrus orchard containing registered trees, used as the spatial unit for field operations and yield tracking.",
  primaryKeyPropertyApiName: "blockId",
  titlePropertyApiName: "blockId",
  implementsInterfaces: interfaceMapping,
  properties: {
    blockId: str(),
    blockName: str(),
    areaHectares: dbl(),
    treeCount: int(),
    soilType: str(),
    lastSurveyedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldOperation = defineObject({
  apiName: "FieldOperation",
  displayName: "Field Operation",
  pluralDisplayName: "Field Operations",
  description: "A scheduled or completed field operation (pruning, spraying, irrigation, harvest) performed on an orchard block, tracked through the governor-gated lifecycle.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    operationType: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    governorDecision: str(),
    costEstimate: dbl(),
    isActive: bool(),
    blockId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyProcurement = defineObject({
  apiName: "SupplyProcurement",
  displayName: "Supply Procurement",
  pluralDisplayName: "Supply Procurements",
  description: "A procurement record for inputs such as fertilizers, pesticides, or equipment needed for orchard operations.",
  primaryKeyPropertyApiName: "procurementId",
  titlePropertyApiName: "procurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    procurementId: str(),
    itemDescription: str(),
    quantity: int(),
    unitCost: dbl(),
    supplierName: str(),
    orderedAt: ts(),
    isApproved: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A governance decision record produced by the CitrusOperationsGovernor, capturing the advise-govern-phase-gate-commit/escalate/hold flow for each operation.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    rationale: str(),
    decidedAt: ts(),
    requiresHumanReview: bool(),
    confidenceScore: dbl(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitrusTree = defineObject({
  apiName: "CitrusTree",
  displayName: "Citrus Tree",
  pluralDisplayName: "Citrus Trees",
  description: "An individual citrus tree record within an orchard block, tracking variety, age, and health status.",
  primaryKeyPropertyApiName: "treeId",
  titlePropertyApiName: "treeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    treeId: str(),
    variety: str(),
    plantingYear: int(),
    healthStatus: str(),
    lastHarvestYield: dbl(),
    isProductive: bool(),
    blockId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing a state transition or decision event in the orchard operations system for full transparency.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBlockContainsTree = defineLink({
  apiName: "blockContainsTree",
  one: {
    object: objOrchardBlock,
    metadata: {
      apiName: "trees",
      displayName: "trees",
      pluralDisplayName: "trees",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitrusTree,
    metadata: {
      apiName: "block",
      displayName: "block",
      pluralDisplayName: "block",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "blockId",
});

export const linkBlockScheduledForOperation = defineLink({
  apiName: "blockScheduledForOperation",
  one: {
    object: objOrchardBlock,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperation,
    metadata: {
      apiName: "block",
      displayName: "block",
      pluralDisplayName: "block",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "blockId",
});

export const linkOperationGovernedByDecision = defineLink({
  apiName: "operationGovernedByDecision",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkOperationRequiresProcurement = defineLink({
  apiName: "operationRequiresProcurement",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "procurements",
      displayName: "procurements",
      pluralDisplayName: "procurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyProcurement,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkDecisionRecordedInLedger = defineLink({
  apiName: "decisionRecordedInLedger",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionRegisterOrchardBlock = defineCreateObjectAction({
  objectType: objOrchardBlock,
  apiName: "register-orchard-block",
  displayName: "Register Orchard Block",
  description: "Create a new orchard block record with area, tree count, and soil classification for a citrus growing operation.",
  status: "active",
  parameterConfiguration: {
    blockId: reqStr(),
    blockName: reqStr(),
    areaHectares: reqDbl(),
    treeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleFieldOperation = defineCreateObjectAction({
  objectType: objFieldOperation,
  apiName: "schedule-field-operation",
  displayName: "Schedule Field Operation",
  description: "Schedule a new field operation (pruning, spraying, irrigation, or harvest) on a specific orchard block with cost estimate.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationType: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "submit-governor-decision",
  displayName: "Submit Governor Decision",
  description: "Record a governor decision (commit, escalate, or hold) for a pending field operation with rationale and confidence score.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSupplyProcurement = defineCreateObjectAction({
  objectType: objSupplyProcurement,
  apiName: "approve-supply-procurement",
  displayName: "Approve Supply Procurement",
  description: "Approve or reject a supply procurement record after governor review, updating the approval status.",
  status: "active",
  parameterConfiguration: {
    procurementId: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateTreeHealthStatus = defineCreateObjectAction({
  objectType: objCitrusTree,
  apiName: "update-tree-health-status",
  displayName: "Update Tree Health Status",
  description: "Update the health status of an individual citrus tree following field inspection or treatment.",
  status: "active",
  parameterConfiguration: {
    treeId: reqStr(),
    variety: reqStr(),
    plantingYear: reqInt(),
    healthStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable audit entry to the ledger recording a state transition or decision event.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
