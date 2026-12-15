import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitRobotTaskProposal {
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
    governorDecision: {
      displayName: 'GovernorDecision';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedByActorId: {
      displayName: 'ProposedByActorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedTimestamp: {
      displayName: 'SubmittedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    targetMemberId: {
      displayName: 'TargetMemberId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskType: {
      displayName: 'TaskType';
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
   * Allows the actor layer to submit a new robot task proposal for governor review before any physical execution.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorDecision?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly proposedByActorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskLevel: ActionParam.PrimitiveType<'string'>;

    readonly submittedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly targetMemberId: ActionParam.PrimitiveType<'string'>;

    readonly taskType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Allows the actor layer to submit a new robot task proposal for governor review before any physical execution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitRobotTaskProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitRobotTaskProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Allows the actor layer to submit a new robot task proposal for governor review before any physical execution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorDecision]
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"string">} [proposedByActorId]
 * @param {ActionParam.PrimitiveType<"string">} riskLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} targetMemberId
 * @param {ActionParam.PrimitiveType<"string">} taskType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitRobotTaskProposal extends ActionDefinition<submitRobotTaskProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitRobotTaskProposal';
    description: 'Allows the actor layer to submit a new robot task proposal for governor review before any physical execution.';
    displayName: 'Submit Robot Task Proposal';
    modifiedEntities: {
      RobotTaskProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitRobotTaskProposal.ParamsDefinition;
    rid: 'ri.action.submit-robot-task-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-robot-task-proposal';

    signatures: submitRobotTaskProposal.Signatures;
  };
  apiName: 'submitRobotTaskProposal';
  type: 'action';
  unsanitizedApiName: 'submit-robot-task-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitRobotTaskProposal: submitRobotTaskProposal = {
  apiName: 'submitRobotTaskProposal',
  type: 'action',
  unsanitizedApiName: 'submit-robot-task-proposal',
  osdkMetadata: $osdkMetadata,
};
