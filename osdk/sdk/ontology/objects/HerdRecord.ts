import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LivestockMember } from './LivestockMember.js';
import type { FeedDispensingSchedule } from './FeedDispensingSchedule.js';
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

export namespace HerdRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'herdId'
    | 'herdName'
    | 'lastAuditTimestamp'
    | 'locationLat'
    | 'locationLon'
    | 'totalHeadCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly feedSchedules: FeedDispensingSchedule.ObjectSet;
    readonly memberRecords: LivestockMember.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'HerdId'
     */
    readonly herdId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'HerdName'
     */
    readonly herdName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastAuditTimestamp'
     */
    readonly lastAuditTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LocationLat'
     */
    readonly locationLat: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LocationLon'
     */
    readonly locationLon: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalHeadCount'
     */
    readonly totalHeadCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HerdRecord, HerdRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HerdRecord.Props = keyof HerdRecord.Props,
  > = $Osdk.Instance<HerdRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HerdRecord.Props = keyof HerdRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HerdRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HerdRecord';
  primaryKeyApiName: 'herdId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HerdRecord.ObjectSet;
    props: HerdRecord.Props;
    linksType: HerdRecord.Links;
    strictProps: HerdRecord.StrictProps;
    requiredProps: 'herdId';
    apiName: 'HerdRecord';
    description: 'A single herd managed by the operator, containing livestock members and associated dairy production data.';
    displayName: 'Herd Record';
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
      feedSchedules: $ObjectMetadata.Link<FeedDispensingSchedule, true>;
      memberRecords: $ObjectMetadata.Link<LivestockMember, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'herdId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'HerdId'
       */
      herdId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HerdName'
       */
      herdName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastAuditTimestamp'
       */
      lastAuditTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LocationLat'
       */
      locationLat: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LocationLon'
       */
      locationLon: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalHeadCount'
       */
      totalHeadCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.HerdRecord';
    status: 'ACTIVE';
    titleProperty: 'herdId';
    type: 'object';
    visibility: undefined;
  };
}

export const HerdRecord = {
  type: 'object',
  apiName: 'HerdRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'herdId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HerdRecord',
  },
} satisfies HerdRecord & { internalDoNotUseMetadata: { rid: string } } as HerdRecord;
