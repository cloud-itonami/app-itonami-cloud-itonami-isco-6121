import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RobotTaskProposal } from './RobotTaskProposal.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace GovernorAuditEntry {
  export type PropertyKeys =
    | 'auditId'
    | 'auditTimestamp'
    | 'createdAt'
    | 'decisionOutcome'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorReasonCode'
    | 'humanSignoffRequired'
    | 'proposalId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly proposalRecord: $SingleLinkAccessor<RobotTaskProposal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuditId'
     */
    readonly auditId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AuditTimestamp'
     */
    readonly auditTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionOutcome'
     */
    readonly decisionOutcome: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorReasonCode'
     */
    readonly governorReasonCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HumanSignoffRequired'
     */
    readonly humanSignoffRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GovernorAuditEntry, GovernorAuditEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernorAuditEntry.Props = keyof GovernorAuditEntry.Props,
  > = $Osdk.Instance<GovernorAuditEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernorAuditEntry.Props = keyof GovernorAuditEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GovernorAuditEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GovernorAuditEntry';
  primaryKeyApiName: 'auditId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GovernorAuditEntry.ObjectSet;
    props: GovernorAuditEntry.Props;
    linksType: GovernorAuditEntry.Links;
    strictProps: GovernorAuditEntry.StrictProps;
    requiredProps: 'auditId';
    apiName: 'GovernorAuditEntry';
    description: 'An immutable audit record of a governor decision on a robot task proposal, ensuring traceability and compliance.';
    displayName: 'Governor Audit Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      proposalRecord: $ObjectMetadata.Link<RobotTaskProposal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'auditId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuditId'
       */
      auditId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditTimestamp'
       */
      auditTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionOutcome'
       */
      decisionOutcome: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorReasonCode'
       */
      governorReasonCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HumanSignoffRequired'
       */
      humanSignoffRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.GovernorAuditEntry';
    status: 'ACTIVE';
    titleProperty: 'auditId';
    type: 'object';
    visibility: undefined;
  };
}

export const GovernorAuditEntry = {
  type: 'object',
  apiName: 'GovernorAuditEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'auditId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GovernorAuditEntry',
  },
} satisfies GovernorAuditEntry & { internalDoNotUseMetadata: { rid: string } } as GovernorAuditEntry;
