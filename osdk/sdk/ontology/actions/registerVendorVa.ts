import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerVendorVa {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cageCode: {
      displayName: 'CageCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    registrationFeePaid: {
      displayName: 'RegistrationFeePaid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    samRegistrationDate: {
      displayName: 'SamRegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    vaRegistrationStatus: {
      displayName: 'VaRegistrationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    vendorLegalName: {
      displayName: 'VendorLegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiate or update a vendor's registration record with the Department of Veterans Affairs, including SAM.gov coordination and fee tracking.
   */
  export interface Params {
    readonly cageCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly registrationFeePaid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly samRegistrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vaRegistrationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly vendorLegalName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate or update a vendor's registration record with the Department of Veterans Affairs, including SAM.gov coordination and fee tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerVendorVa.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerVendorVa.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate or update a vendor's registration record with the Department of Veterans Affairs, including SAM.gov coordination and fee tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cageCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [registrationFeePaid]
 * @param {ActionParam.PrimitiveType<"timestamp">} samRegistrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [vaRegistrationStatus]
 * @param {ActionParam.PrimitiveType<"string">} vendorLegalName
 */
export interface registerVendorVa extends ActionDefinition<registerVendorVa.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerVendorVa';
    description: "Initiate or update a vendor's registration record with the Department of Veterans Affairs, including SAM.gov coordination and fee tracking.";
    displayName: 'Register Vendor with VA';
    modifiedEntities: {
      VendorRegistrationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerVendorVa.ParamsDefinition;
    rid: 'ri.action.register-vendor-va';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-vendor-va';

    signatures: registerVendorVa.Signatures;
  };
  apiName: 'registerVendorVa';
  type: 'action';
  unsanitizedApiName: 'register-vendor-va';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerVendorVa: registerVendorVa = {
  apiName: 'registerVendorVa',
  type: 'action',
  unsanitizedApiName: 'register-vendor-va',
  osdkMetadata: $osdkMetadata,
};
