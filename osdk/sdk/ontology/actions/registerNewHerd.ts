import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerNewHerd {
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
    herdId: {
      displayName: 'HerdId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    herdName: {
      displayName: 'HerdName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastAuditTimestamp: {
      displayName: 'LastAuditTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    locationLat: {
      displayName: 'LocationLat';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    locationLon: {
      displayName: 'LocationLon';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    totalHeadCount: {
      displayName: 'TotalHeadCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Registers a new herd under the operator's ownership, initializing location and head-count tracking.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly herdId: ActionParam.PrimitiveType<'string'>;

    readonly herdName: ActionParam.PrimitiveType<'string'>;

    readonly lastAuditTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly locationLat: ActionParam.PrimitiveType<'double'>;

    readonly locationLon: ActionParam.PrimitiveType<'double'>;

    readonly totalHeadCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new herd under the operator's ownership, initializing location and head-count tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerNewHerd.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerNewHerd.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new herd under the operator's ownership, initializing location and head-count tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} herdId
 * @param {ActionParam.PrimitiveType<"string">} herdName
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAuditTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} locationLat
 * @param {ActionParam.PrimitiveType<"double">} locationLon
 * @param {ActionParam.PrimitiveType<"integer">} [totalHeadCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerNewHerd extends ActionDefinition<registerNewHerd.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerNewHerd';
    description: "Registers a new herd under the operator's ownership, initializing location and head-count tracking.";
    displayName: 'Register New Herd';
    modifiedEntities: {
      HerdRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerNewHerd.ParamsDefinition;
    rid: 'ri.action.register-new-herd';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-new-herd';

    signatures: registerNewHerd.Signatures;
  };
  apiName: 'registerNewHerd';
  type: 'action';
  unsanitizedApiName: 'register-new-herd';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerNewHerd: registerNewHerd = {
  apiName: 'registerNewHerd',
  type: 'action',
  unsanitizedApiName: 'register-new-herd',
  osdkMetadata: $osdkMetadata,
};
