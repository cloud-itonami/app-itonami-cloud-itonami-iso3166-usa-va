export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-va" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.vavendorcompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166UsaVa" as const;
export const ONTOLOGY_DISPLAY_NAME = "VA Vendor Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating Department of Veterans Affairs vendor registration, VAAR procurement rules, and veteran-preference program eligibility for independent compliance operators." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/va-vendor-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VendorRegistrationRecord": "entityId",
  "ProcurementRegulation": "entityId",
  "VeteranPreferenceProgram": "entityId",
  "ComplianceObligation": "entityId",
  "CitationVerification": "entityId",
  "OperatorEngagement": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-vendor-va": {
    "objectType": "VendorRegistrationRecord",
    "primaryKey": "entityId"
  },
  "verify-citation-ecfr": {
    "objectType": "CitationVerification",
    "primaryKey": "entityId"
  },
  "flag-compliance-gap": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "update-program-status": {
    "objectType": "VeteranPreferenceProgram",
    "primaryKey": "entityId"
  },
  "open-operator-engagement": {
    "objectType": "OperatorEngagement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
