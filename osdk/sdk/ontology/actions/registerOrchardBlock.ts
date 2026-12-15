import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerOrchardBlock {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    areaHectares: {
      displayName: 'AreaHectares';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    blockId: {
      displayName: 'BlockId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    blockName: {
      displayName: 'BlockName';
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
    lastSurveyedAt: {
      displayName: 'LastSurveyedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    soilType: {
      displayName: 'SoilType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    treeCount: {
      displayName: 'TreeCount';
      multiplicity: false;
      nullable: false;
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
   * Create a new orchard block record with area, tree count, and soil classification for a citrus growing operation.
   */
  export interface Params {
    readonly areaHectares: ActionParam.PrimitiveType<'double'>;

    readonly blockId: ActionParam.PrimitiveType<'string'>;

    readonly blockName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastSurveyedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly soilType?: ActionParam.PrimitiveType<'string'> | null;

    readonly treeCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new orchard block record with area, tree count, and soil classification for a citrus growing operation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerOrchardBlock.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerOrchardBlock.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new orchard block record with area, tree count, and soil classification for a citrus growing operation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} areaHectares
 * @param {ActionParam.PrimitiveType<"string">} blockId
 * @param {ActionParam.PrimitiveType<"string">} blockName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSurveyedAt]
 * @param {ActionParam.PrimitiveType<"string">} [soilType]
 * @param {ActionParam.PrimitiveType<"integer">} treeCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerOrchardBlock extends ActionDefinition<registerOrchardBlock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerOrchardBlock';
    description: 'Create a new orchard block record with area, tree count, and soil classification for a citrus growing operation.';
    displayName: 'Register Orchard Block';
    modifiedEntities: {
      OrchardBlock: {
        created: true;
        modified: false;
      };
    };
    parameters: registerOrchardBlock.ParamsDefinition;
    rid: 'ri.action.register-orchard-block';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-orchard-block';

    signatures: registerOrchardBlock.Signatures;
  };
  apiName: 'registerOrchardBlock';
  type: 'action';
  unsanitizedApiName: 'register-orchard-block';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerOrchardBlock: registerOrchardBlock = {
  apiName: 'registerOrchardBlock',
  type: 'action',
  unsanitizedApiName: 'register-orchard-block',
  osdkMetadata: $osdkMetadata,
};
