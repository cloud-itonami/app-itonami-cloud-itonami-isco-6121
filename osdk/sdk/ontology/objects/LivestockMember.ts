import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HerdRecord } from './HerdRecord.js';
import type { DairyProductionLog } from './DairyProductionLog.js';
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

export namespace LivestockMember {
  export type PropertyKeys =
    | 'birthDate'
    | 'breed'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'healthScore'
    | 'herdId'
    | 'isPregnant'
    | 'memberId'
    | 'proposalId'
    | 'species'
    | 'tagNumber'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly herdRecord: $SingleLinkAccessor<HerdRecord>;
    readonly productionLogs: DairyProductionLog.ObjectSet;
    readonly proposalRecord: $SingleLinkAccessor<RobotTaskProposal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BirthDate'
     */
    readonly birthDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Breed'
     */
    readonly breed: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'HealthScore'
     */
    readonly healthScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HerdId'
     */
    readonly herdId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPregnant'
     */
    readonly isPregnant: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberId'
     */
    readonly memberId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Species'
     */
    readonly species: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TagNumber'
     */
    readonly tagNumber: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LivestockMember, LivestockMember.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LivestockMember.Props = keyof LivestockMember.Props,
  > = $Osdk.Instance<LivestockMember, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LivestockMember.Props = keyof LivestockMember.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LivestockMember extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LivestockMember';
  primaryKeyApiName: 'memberId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LivestockMember.ObjectSet;
    props: LivestockMember.Props;
    linksType: LivestockMember.Links;
    strictProps: LivestockMember.StrictProps;
    requiredProps: 'memberId';
    apiName: 'LivestockMember';
    description: 'An individual animal within a herd, with health and production attributes tracked by the monitoring robot.';
    displayName: 'Livestock Member';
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
      herdRecord: $ObjectMetadata.Link<HerdRecord, false>;
      productionLogs: $ObjectMetadata.Link<DairyProductionLog, true>;
      proposalRecord: $ObjectMetadata.Link<RobotTaskProposal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'memberId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BirthDate'
       */
      birthDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Breed'
       */
      breed: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'HealthScore'
       */
      healthScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HerdId'
       */
      herdId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPregnant'
       */
      isPregnant: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberId'
       */
      memberId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Species'
       */
      species: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TagNumber'
       */
      tagNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.LivestockMember';
    status: 'ACTIVE';
    titleProperty: 'memberId';
    type: 'object';
    visibility: undefined;
  };
}

export const LivestockMember = {
  type: 'object',
  apiName: 'LivestockMember',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'memberId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LivestockMember',
  },
} satisfies LivestockMember & { internalDoNotUseMetadata: { rid: string } } as LivestockMember;
