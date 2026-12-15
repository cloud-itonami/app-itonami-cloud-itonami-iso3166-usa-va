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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-va under ADR-2608130100 and ADR-0093.",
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

export const objVendorRegistrationRecord = defineObject({
  apiName: "VendorRegistrationRecord",
  displayName: "Vendor Registration Record",
  pluralDisplayName: "Vendor Registration Records",
  description: "A record tracking a vendor's registration status with the Department of Veterans Affairs, including SAM.gov and VA-specific registration milestones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vendorLegalName: str(),
    cageCode: str(),
    samRegistrationDate: ts(),
    vaRegistrationStatus: str(),
    registrationFeePaid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegulation = defineObject({
  apiName: "ProcurementRegulation",
  displayName: "Procurement Regulation",
  pluralDisplayName: "Procurement Regulations",
  description: "A specific regulation or clause from 38 CFR chapter I or 48 CFR chapter 8 (VAAR) that governs VA procurement activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    citationLabel: str(),
    chapterCode: str(),
    partNumber: str(),
    sectionNumber: str(),
    lastVerifiedDate: ts(),
    nodePath: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVeteranPreferenceProgram = defineObject({
  apiName: "VeteranPreferenceProgram",
  displayName: "Veteran Preference Program",
  pluralDisplayName: "Veteran Preference Programs",
  description: "A VA veteran-preference program such as the veteran-owned small business program, including its current certification status and eligibility criteria.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    programName: str(),
    certificationActive: bool(),
    governingCfrPart: str(),
    programStatus: str(),
    lastStatusChange: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific compliance obligation derived from VA procurement regulations that a vendor must satisfy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationDescription: str(),
    severityLevel: str(),
    deadlineDays: int(),
    isMandatory: bool(),
    sourceRegulationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationVerification = defineObject({
  apiName: "CitationVerification",
  displayName: "Citation Verification",
  pluralDisplayName: "Citation Verifications",
  description: "A verification event confirming that a statutory citation matches the official eCFR source, including the byte-exact label and confirmation date.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verifiedLabelDescription: str(),
    verificationDate: ts(),
    verificationResult: str(),
    sourceUrl: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorEngagement = defineObject({
  apiName: "OperatorEngagement",
  displayName: "Operator Engagement",
  pluralDisplayName: "Operator Engagements",
  description: "An engagement record tracking an independent operator's interaction with VA procurement compliance workflows, including scope and deliverables.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    engagementScope: str(),
    engagementStartDate: ts(),
    engagementEndDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVendorRegistrationObligations = defineLink({
  apiName: "vendorRegistrationObligations",
  one: {
    object: objVendorRegistrationRecord,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "vendorRegistrations",
      displayName: "vendorRegistrations",
      pluralDisplayName: "vendorRegistrations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulationCreatesObligation = defineLink({
  apiName: "regulationCreatesObligation",
  one: {
    object: objProcurementRegulation,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "sourceRegulations",
      displayName: "sourceRegulations",
      pluralDisplayName: "sourceRegulations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulationVerifiedBy = defineLink({
  apiName: "regulationVerifiedBy",
  one: {
    object: objProcurementRegulation,
    metadata: {
      apiName: "verifications",
      displayName: "verifications",
      pluralDisplayName: "verifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationVerification,
    metadata: {
      apiName: "verifiedRegulations",
      displayName: "verifiedRegulations",
      pluralDisplayName: "verifiedRegulations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProgramGovernsRegulation = defineLink({
  apiName: "programGovernsRegulation",
  one: {
    object: objVeteranPreferenceProgram,
    metadata: {
      apiName: "governingRegulations",
      displayName: "governingRegulations",
      pluralDisplayName: "governingRegulations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegulation,
    metadata: {
      apiName: "governedPrograms",
      displayName: "governedPrograms",
      pluralDisplayName: "governedPrograms",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementCoversVendor = defineLink({
  apiName: "engagementCoversVendor",
  one: {
    object: objOperatorEngagement,
    metadata: {
      apiName: "vendorRecords",
      displayName: "vendorRecords",
      pluralDisplayName: "vendorRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVendorRegistrationRecord,
    metadata: {
      apiName: "engagements",
      displayName: "engagements",
      pluralDisplayName: "engagements",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterVendorVa = defineCreateObjectAction({
  objectType: objVendorRegistrationRecord,
  apiName: "register-vendor-va",
  displayName: "Register Vendor with VA",
  description: "Initiate or update a vendor's registration record with the Department of Veterans Affairs, including SAM.gov coordination and fee tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vendorLegalName: reqStr(),
    cageCode: reqStr(),
    samRegistrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCitationEcfr = defineCreateObjectAction({
  objectType: objCitationVerification,
  apiName: "verify-citation-ecfr",
  displayName: "Verify Citation Against eCFR",
  description: "Create a new citation verification record by checking a regulation citation against the official eCFR versioner API and recording the byte-exact result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verifiedLabelDescription: reqStr(),
    verificationDate: reqTs(),
    verificationResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagComplianceGap = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "flag-compliance-gap",
  displayName: "Flag Compliance Gap",
  description: "Create or update a compliance obligation record when a gap is identified between a vendor's current status and VA procurement requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationDescription: reqStr(),
    severityLevel: reqStr(),
    deadlineDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateProgramStatus = defineCreateObjectAction({
  objectType: objVeteranPreferenceProgram,
  apiName: "update-program-status",
  displayName: "Update Veteran Preference Program Status",
  description: "Update the certification status and governing details of a veteran-preference program, such as tracking the sunset of 38 CFR part 74 certifications.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    programName: reqStr(),
    certificationActive: reqBool(),
    governingCfrPart: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenOperatorEngagement = defineCreateObjectAction({
  objectType: objOperatorEngagement,
  apiName: "open-operator-engagement",
  displayName: "Open Operator Engagement",
  description: "Create a new compliance navigation engagement for an independent operator working within VA procurement scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    engagementScope: reqStr(),
    engagementStartDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
