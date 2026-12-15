import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateTreeHealthStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blockId: {
      displayName: 'BlockId';
      multiplicity: false;
      nullable: true;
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
    healthStatus: {
      displayName: 'HealthStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isProductive: {
      displayName: 'IsProductive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastHarvestYield: {
      displayName: 'LastHarvestYield';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    plantingYear: {
      displayName: 'PlantingYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    treeId: {
      displayName: 'TreeId';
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
    variety: {
      displayName: 'Variety';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Update the health status of an individual citrus tree following field inspection or treatment.
   */
  export interface Params {
    readonly blockId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly healthStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProductive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastHarvestYield?: ActionParam.PrimitiveType<'double'> | null;

    readonly plantingYear: ActionParam.PrimitiveType<'integer'>;

    readonly treeId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly variety: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the health status of an individual citrus tree following field inspection or treatment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateTreeHealthStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateTreeHealthStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the health status of an individual citrus tree following field inspection or treatment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [blockId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} healthStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isProductive]
 * @param {ActionParam.PrimitiveType<"double">} [lastHarvestYield]
 * @param {ActionParam.PrimitiveType<"integer">} plantingYear
 * @param {ActionParam.PrimitiveType<"string">} treeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} variety
 */
export interface updateTreeHealthStatus extends ActionDefinition<updateTreeHealthStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateTreeHealthStatus';
    description: 'Update the health status of an individual citrus tree following field inspection or treatment.';
    displayName: 'Update Tree Health Status';
    modifiedEntities: {
      CitrusTree: {
        created: true;
        modified: false;
      };
    };
    parameters: updateTreeHealthStatus.ParamsDefinition;
    rid: 'ri.action.update-tree-health-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-tree-health-status';

    signatures: updateTreeHealthStatus.Signatures;
  };
  apiName: 'updateTreeHealthStatus';
  type: 'action';
  unsanitizedApiName: 'update-tree-health-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateTreeHealthStatus: updateTreeHealthStatus = {
  apiName: 'updateTreeHealthStatus',
  type: 'action',
  unsanitizedApiName: 'update-tree-health-status',
  osdkMetadata: $osdkMetadata,
};
