import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openOperatorEngagement {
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
    engagementEndDate: {
      displayName: 'EngagementEndDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    engagementScope: {
      displayName: 'EngagementScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    engagementStartDate: {
      displayName: 'EngagementStartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorName: {
      displayName: 'OperatorName';
      multiplicity: false;
      nullable: false;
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
   * Create a new compliance navigation engagement for an independent operator working within VA procurement scope.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementEndDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly engagementScope: ActionParam.PrimitiveType<'string'>;

    readonly engagementStartDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new compliance navigation engagement for an independent operator working within VA procurement scope.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openOperatorEngagement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openOperatorEngagement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new compliance navigation engagement for an independent operator working within VA procurement scope.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [engagementEndDate]
 * @param {ActionParam.PrimitiveType<"string">} engagementScope
 * @param {ActionParam.PrimitiveType<"timestamp">} engagementStartDate
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} operatorName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openOperatorEngagement extends ActionDefinition<openOperatorEngagement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openOperatorEngagement';
    description: 'Create a new compliance navigation engagement for an independent operator working within VA procurement scope.';
    displayName: 'Open Operator Engagement';
    modifiedEntities: {
      OperatorEngagement: {
        created: true;
        modified: false;
      };
    };
    parameters: openOperatorEngagement.ParamsDefinition;
    rid: 'ri.action.open-operator-engagement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-operator-engagement';

    signatures: openOperatorEngagement.Signatures;
  };
  apiName: 'openOperatorEngagement';
  type: 'action';
  unsanitizedApiName: 'open-operator-engagement';
  osdkMetadata: typeof $osdkMetadata;
}

export const openOperatorEngagement: openOperatorEngagement = {
  apiName: 'openOperatorEngagement',
  type: 'action',
  unsanitizedApiName: 'open-operator-engagement',
  osdkMetadata: $osdkMetadata,
};
