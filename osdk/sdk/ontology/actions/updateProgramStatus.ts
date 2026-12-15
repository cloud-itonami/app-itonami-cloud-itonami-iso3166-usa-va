import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateProgramStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationActive: {
      displayName: 'CertificationActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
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
    governingCfrPart: {
      displayName: 'GoverningCfrPart';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastStatusChange: {
      displayName: 'LastStatusChange';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    programName: {
      displayName: 'ProgramName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    programStatus: {
      displayName: 'ProgramStatus';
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
  };

  /**
   * Update the certification status and governing details of a veteran-preference program, such as tracking the sunset of 38 CFR part 74 certifications.
   */
  export interface Params {
    readonly certificationActive: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governingCfrPart: ActionParam.PrimitiveType<'string'>;

    readonly lastStatusChange?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly programName: ActionParam.PrimitiveType<'string'>;

    readonly programStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the certification status and governing details of a veteran-preference program, such as tracking the sunset of 38 CFR part 74 certifications.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateProgramStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateProgramStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the certification status and governing details of a veteran-preference program, such as tracking the sunset of 38 CFR part 74 certifications.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} certificationActive
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governingCfrPart
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastStatusChange]
 * @param {ActionParam.PrimitiveType<"string">} programName
 * @param {ActionParam.PrimitiveType<"string">} [programStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateProgramStatus extends ActionDefinition<updateProgramStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateProgramStatus';
    description: 'Update the certification status and governing details of a veteran-preference program, such as tracking the sunset of 38 CFR part 74 certifications.';
    displayName: 'Update Veteran Preference Program Status';
    modifiedEntities: {
      VeteranPreferenceProgram: {
        created: true;
        modified: false;
      };
    };
    parameters: updateProgramStatus.ParamsDefinition;
    rid: 'ri.action.update-program-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-program-status';

    signatures: updateProgramStatus.Signatures;
  };
  apiName: 'updateProgramStatus';
  type: 'action';
  unsanitizedApiName: 'update-program-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateProgramStatus: updateProgramStatus = {
  apiName: 'updateProgramStatus',
  type: 'action',
  unsanitizedApiName: 'update-program-status',
  osdkMetadata: $osdkMetadata,
};
