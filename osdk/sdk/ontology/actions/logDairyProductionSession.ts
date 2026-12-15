import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logDairyProductionSession {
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
    fatContentPercent: {
      displayName: 'FatContentPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isQualityAlert: {
      displayName: 'IsQualityAlert';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    logId: {
      displayName: 'LogId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    memberId: {
      displayName: 'MemberId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proteinContentPercent: {
      displayName: 'ProteinContentPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sessionTimestamp: {
      displayName: 'SessionTimestamp';
      multiplicity: false;
      nullable: true;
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
    yieldLiters: {
      displayName: 'YieldLiters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Records milk yield and quality metrics from a milking session for a specific livestock member.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fatContentPercent: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isQualityAlert?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly logId: ActionParam.PrimitiveType<'string'>;

    readonly memberId?: ActionParam.PrimitiveType<'string'> | null;

    readonly proteinContentPercent: ActionParam.PrimitiveType<'double'>;

    readonly sessionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yieldLiters: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records milk yield and quality metrics from a milking session for a specific livestock member.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logDairyProductionSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logDairyProductionSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records milk yield and quality metrics from a milking session for a specific livestock member.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fatContentPercent
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isQualityAlert]
 * @param {ActionParam.PrimitiveType<"string">} logId
 * @param {ActionParam.PrimitiveType<"string">} [memberId]
 * @param {ActionParam.PrimitiveType<"double">} proteinContentPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} [sessionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} yieldLiters
 */
export interface logDairyProductionSession extends ActionDefinition<logDairyProductionSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logDairyProductionSession';
    description: 'Records milk yield and quality metrics from a milking session for a specific livestock member.';
    displayName: 'Log Dairy Production Session';
    modifiedEntities: {
      DairyProductionLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logDairyProductionSession.ParamsDefinition;
    rid: 'ri.action.log-dairy-production-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-dairy-production-session';

    signatures: logDairyProductionSession.Signatures;
  };
  apiName: 'logDairyProductionSession';
  type: 'action';
  unsanitizedApiName: 'log-dairy-production-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const logDairyProductionSession: logDairyProductionSession = {
  apiName: 'logDairyProductionSession',
  type: 'action',
  unsanitizedApiName: 'log-dairy-production-session',
  osdkMetadata: $osdkMetadata,
};
