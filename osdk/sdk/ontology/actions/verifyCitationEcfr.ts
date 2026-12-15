import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCitationEcfr {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verificationDate: {
      displayName: 'VerificationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    verificationResult: {
      displayName: 'VerificationResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verifiedLabelDescription: {
      displayName: 'VerifiedLabelDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new citation verification record by checking a regulation citation against the official eCFR versioner API and recording the byte-exact result.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly verificationResult: ActionParam.PrimitiveType<'string'>;

    readonly verifiedLabelDescription: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new citation verification record by checking a regulation citation against the official eCFR versioner API and recording the byte-exact result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCitationEcfr.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCitationEcfr.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new citation verification record by checking a regulation citation against the official eCFR versioner API and recording the byte-exact result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [sourceUrl]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verificationDate
 * @param {ActionParam.PrimitiveType<"string">} verificationResult
 * @param {ActionParam.PrimitiveType<"string">} verifiedLabelDescription
 */
export interface verifyCitationEcfr extends ActionDefinition<verifyCitationEcfr.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCitationEcfr';
    description: 'Create a new citation verification record by checking a regulation citation against the official eCFR versioner API and recording the byte-exact result.';
    displayName: 'Verify Citation Against eCFR';
    modifiedEntities: {
      CitationVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCitationEcfr.ParamsDefinition;
    rid: 'ri.action.verify-citation-ecfr';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-citation-ecfr';

    signatures: verifyCitationEcfr.Signatures;
  };
  apiName: 'verifyCitationEcfr';
  type: 'action';
  unsanitizedApiName: 'verify-citation-ecfr';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCitationEcfr: verifyCitationEcfr = {
  apiName: 'verifyCitationEcfr',
  type: 'action',
  unsanitizedApiName: 'verify-citation-ecfr',
  osdkMetadata: $osdkMetadata,
};
