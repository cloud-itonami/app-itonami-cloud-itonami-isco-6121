export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-6121" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-612-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.livestockdairyherdops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco6121" as const;
export const ONTOLOGY_DISPLAY_NAME = "Livestock & Dairy Herd Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent livestock and dairy producer where a herd-monitoring robot performs health sensing and feed dispensing under a governor-gated actor, with the operator retaining full owners" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/livestock-dairy-herd-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HerdRecord": "herdId",
  "LivestockMember": "memberId",
  "RobotTaskProposal": "proposalId",
  "DairyProductionLog": "logId",
  "GovernorAuditEntry": "auditId",
  "FeedDispensingSchedule": "scheduleId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-herd": {
    "objectType": "HerdRecord",
    "primaryKey": "herdId"
  },
  "submit-robot-task-proposal": {
    "objectType": "RobotTaskProposal",
    "primaryKey": "proposalId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorAuditEntry",
    "primaryKey": "auditId"
  },
  "log-dairy-production-session": {
    "objectType": "DairyProductionLog",
    "primaryKey": "logId"
  },
  "update-feed-dispensing-schedule": {
    "objectType": "FeedDispensingSchedule",
    "primaryKey": "scheduleId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
