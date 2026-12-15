import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateShrineWeights {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    shrineName: {
      displayName: 'ShrineName';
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
    weightDistribution: {
      displayName: 'WeightDistribution';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates the weight distribution of an existing shrine. Weights are provided as a JSON map of fortune labels to integer values.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly shrineName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightDistribution: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the weight distribution of an existing shrine. Weights are provided as a JSON map of fortune labels to integer values.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateShrineWeights.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateShrineWeights.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the weight distribution of an existing shrine. Weights are provided as a JSON map of fortune labels to integer values.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"string">} shrineName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} weightDistribution
 */
export interface updateShrineWeights extends ActionDefinition<updateShrineWeights.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateShrineWeights';
    description: 'Updates the weight distribution of an existing shrine. Weights are provided as a JSON map of fortune labels to integer values.';
    displayName: 'Update Shrine Weights';
    modifiedEntities: {
      Shrine: {
        created: true;
        modified: false;
      };
    };
    parameters: updateShrineWeights.ParamsDefinition;
    rid: 'ri.action.update-shrine-weights';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-shrine-weights';

    signatures: updateShrineWeights.Signatures;
  };
  apiName: 'updateShrineWeights';
  type: 'action';
  unsanitizedApiName: 'update-shrine-weights';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateShrineWeights: updateShrineWeights = {
  apiName: 'updateShrineWeights',
  type: 'action',
  unsanitizedApiName: 'update-shrine-weights',
  osdkMetadata: $osdkMetadata,
};
