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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-6121 under ADR-2608130100 and ADR-0093.",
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

export const objHerdRecord = defineObject({
  apiName: "HerdRecord",
  displayName: "Herd Record",
  pluralDisplayName: "Herd Records",
  description: "A single herd managed by the operator, containing livestock members and associated dairy production data.",
  primaryKeyPropertyApiName: "herdId",
  titlePropertyApiName: "herdId",
  implementsInterfaces: interfaceMapping,
  properties: {
    herdId: str(),
    herdName: str(),
    locationLat: dbl(),
    locationLon: dbl(),
    totalHeadCount: int(),
    lastAuditTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLivestockMember = defineObject({
  apiName: "LivestockMember",
  displayName: "Livestock Member",
  pluralDisplayName: "Livestock Members",
  description: "An individual animal within a herd, with health and production attributes tracked by the monitoring robot.",
  primaryKeyPropertyApiName: "memberId",
  titlePropertyApiName: "memberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    memberId: str(),
    tagNumber: str(),
    species: str(),
    breed: str(),
    birthDate: ts(),
    healthScore: dbl(),
    isPregnant: bool(),
    herdId: str(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotTaskProposal = defineObject({
  apiName: "RobotTaskProposal",
  displayName: "Robot Task Proposal",
  pluralDisplayName: "Robot Task Proposals",
  description: "A proposed physical action for the herd-monitoring robot, originating from the actor layer and requiring governor gating before execution.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    taskType: str(),
    riskLevel: str(),
    targetMemberId: str(),
    proposedByActorId: str(),
    governorDecision: str(),
    submittedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDairyProductionLog = defineObject({
  apiName: "DairyProductionLog",
  displayName: "Dairy Production Log",
  pluralDisplayName: "Dairy Production Logs",
  description: "A record of milk yield and quality metrics for a livestock member during a milking session.",
  primaryKeyPropertyApiName: "logId",
  titlePropertyApiName: "logId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logId: str(),
    yieldLiters: dbl(),
    fatContentPercent: dbl(),
    proteinContentPercent: dbl(),
    sessionTimestamp: ts(),
    isQualityAlert: bool(),
    memberId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorAuditEntry = defineObject({
  apiName: "GovernorAuditEntry",
  displayName: "Governor Audit Entry",
  pluralDisplayName: "Governor Audit Entrys",
  description: "An immutable audit record of a governor decision on a robot task proposal, ensuring traceability and compliance.",
  primaryKeyPropertyApiName: "auditId",
  titlePropertyApiName: "auditId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditId: str(),
    proposalId: str(),
    decisionOutcome: str(),
    governorReasonCode: str(),
    humanSignoffRequired: bool(),
    auditTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFeedDispensingSchedule = defineObject({
  apiName: "FeedDispensingSchedule",
  displayName: "Feed Dispensing Schedule",
  pluralDisplayName: "Feed Dispensing Schedules",
  description: "A schedule defining feed quantities and timing for a herd or individual member, optimized by the actor layer.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    feedType: str(),
    dailyQuantityKg: dbl(),
    dispensingIntervalMinutes: int(),
    isActive: bool(),
    lastModifiedTimestamp: ts(),
    herdId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHerdContainsMember = defineLink({
  apiName: "herdContainsMember",
  one: {
    object: objHerdRecord,
    metadata: {
      apiName: "memberRecords",
      displayName: "memberRecords",
      pluralDisplayName: "memberRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLivestockMember,
    metadata: {
      apiName: "herdRecord",
      displayName: "herdRecord",
      pluralDisplayName: "herdRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "herdId",
});

export const linkMemberHasProductionLog = defineLink({
  apiName: "memberHasProductionLog",
  one: {
    object: objLivestockMember,
    metadata: {
      apiName: "productionLogs",
      displayName: "productionLogs",
      pluralDisplayName: "productionLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDairyProductionLog,
    metadata: {
      apiName: "memberRecord",
      displayName: "memberRecord",
      pluralDisplayName: "memberRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkProposalTargetsMember = defineLink({
  apiName: "proposalTargetsMember",
  one: {
    object: objRobotTaskProposal,
    metadata: {
      apiName: "targetedProposals",
      displayName: "targetedProposals",
      pluralDisplayName: "targetedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLivestockMember,
    metadata: {
      apiName: "proposalRecord",
      displayName: "proposalRecord",
      pluralDisplayName: "proposalRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkProposalAuditedByEntry = defineLink({
  apiName: "proposalAuditedByEntry",
  one: {
    object: objRobotTaskProposal,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorAuditEntry,
    metadata: {
      apiName: "proposalRecord",
      displayName: "proposalRecord",
      pluralDisplayName: "proposalRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkHerdHasFeedSchedule = defineLink({
  apiName: "herdHasFeedSchedule",
  one: {
    object: objHerdRecord,
    metadata: {
      apiName: "feedSchedules",
      displayName: "feedSchedules",
      pluralDisplayName: "feedSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeedDispensingSchedule,
    metadata: {
      apiName: "herdRecord",
      displayName: "herdRecord",
      pluralDisplayName: "herdRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "herdId",
});

export const actionRegisterNewHerd = defineCreateObjectAction({
  objectType: objHerdRecord,
  apiName: "register-new-herd",
  displayName: "Register New Herd",
  description: "Registers a new herd under the operator's ownership, initializing location and head-count tracking.",
  status: "active",
  parameterConfiguration: {
    herdId: reqStr(),
    herdName: reqStr(),
    locationLat: reqDbl(),
    locationLon: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRobotTaskProposal = defineCreateObjectAction({
  objectType: objRobotTaskProposal,
  apiName: "submit-robot-task-proposal",
  displayName: "Submit Robot Task Proposal",
  description: "Allows the actor layer to submit a new robot task proposal for governor review before any physical execution.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    taskType: reqStr(),
    riskLevel: reqStr(),
    targetMemberId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorAuditEntry,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Records a human sign-off approval for a safety-critical or high-risk robot task proposal.",
  status: "active",
  parameterConfiguration: {
    auditId: reqStr(),
    proposalId: reqStr(),
    decisionOutcome: reqStr(),
    governorReasonCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogDairyProductionSession = defineCreateObjectAction({
  objectType: objDairyProductionLog,
  apiName: "log-dairy-production-session",
  displayName: "Log Dairy Production Session",
  description: "Records milk yield and quality metrics from a milking session for a specific livestock member.",
  status: "active",
  parameterConfiguration: {
    logId: reqStr(),
    yieldLiters: reqDbl(),
    fatContentPercent: reqDbl(),
    proteinContentPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateFeedDispensingSchedule = defineCreateObjectAction({
  objectType: objFeedDispensingSchedule,
  apiName: "update-feed-dispensing-schedule",
  displayName: "Update Feed Dispensing Schedule",
  description: "Modifies feed quantities, timing, or activation status for an existing feed dispensing schedule.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    feedType: reqStr(),
    dailyQuantityKg: reqDbl(),
    dispensingIntervalMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
