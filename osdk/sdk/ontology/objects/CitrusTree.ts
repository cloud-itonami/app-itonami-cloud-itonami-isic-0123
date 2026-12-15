import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OrchardBlock } from './OrchardBlock.js';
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

export namespace CitrusTree {
  export type PropertyKeys =
    | 'blockId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'healthStatus'
    | 'isProductive'
    | 'lastHarvestYield'
    | 'plantingYear'
    | 'treeId'
    | 'updatedAt'
    | 'validationDigest'
    | 'variety';

  export interface Links {
    readonly block: $SingleLinkAccessor<OrchardBlock>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BlockId'
     */
    readonly blockId: $PropType['string'] | undefined;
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
     *   display name: 'HealthStatus'
     */
    readonly healthStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsProductive'
     */
    readonly isProductive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastHarvestYield'
     */
    readonly lastHarvestYield: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlantingYear'
     */
    readonly plantingYear: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TreeId'
     */
    readonly treeId: $PropType['string'];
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
    /**
     *   property status: active
     *
     *   display name: 'Variety'
     */
    readonly variety: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CitrusTree, CitrusTree.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CitrusTree.Props = keyof CitrusTree.Props,
  > = $Osdk.Instance<CitrusTree, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CitrusTree.Props = keyof CitrusTree.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CitrusTree extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CitrusTree';
  primaryKeyApiName: 'treeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CitrusTree.ObjectSet;
    props: CitrusTree.Props;
    linksType: CitrusTree.Links;
    strictProps: CitrusTree.StrictProps;
    requiredProps: 'treeId';
    apiName: 'CitrusTree';
    description: 'An individual citrus tree record within an orchard block, tracking variety, age, and health status.';
    displayName: 'Citrus Tree';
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
      block: $ObjectMetadata.Link<OrchardBlock, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'treeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BlockId'
       */
      blockId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HealthStatus'
       */
      healthStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsProductive'
       */
      isProductive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastHarvestYield'
       */
      lastHarvestYield: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlantingYear'
       */
      plantingYear: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TreeId'
       */
      treeId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'Variety'
       */
      variety: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CitrusTree';
    status: 'ACTIVE';
    titleProperty: 'treeId';
    type: 'object';
    visibility: undefined;
  };
}

export const CitrusTree = {
  type: 'object',
  apiName: 'CitrusTree',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'treeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CitrusTree',
  },
} satisfies CitrusTree & { internalDoNotUseMetadata: { rid: string } } as CitrusTree;
