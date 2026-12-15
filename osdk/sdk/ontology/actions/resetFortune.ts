import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resetFortune {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    drawnAt: {
      displayName: 'DrawnAt';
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
    fortuneLabel: {
      displayName: 'FortuneLabel';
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
    isTied: {
      displayName: 'IsTied';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    personIdentifier: {
      displayName: 'PersonIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shrineId: {
      displayName: 'ShrineId';
      multiplicity: false;
      nullable: true;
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
   * Marks a fortune record as tied (reset), releasing it so the person may draw again from the same shrine.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly drawnAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fortuneLabel: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTied?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly personIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly shrineId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a fortune record as tied (reset), releasing it so the person may draw again from the same shrine.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resetFortune.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resetFortune.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a fortune record as tied (reset), releasing it so the person may draw again from the same shrine.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} drawnAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fortuneLabel
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isTied]
 * @param {ActionParam.PrimitiveType<"string">} personIdentifier
 * @param {ActionParam.PrimitiveType<"string">} [shrineId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resetFortune extends ActionDefinition<resetFortune.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resetFortune';
    description: 'Marks a fortune record as tied (reset), releasing it so the person may draw again from the same shrine.';
    displayName: 'Reset (Untie) Fortune';
    modifiedEntities: {
      FortuneRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: resetFortune.ParamsDefinition;
    rid: 'ri.action.reset-fortune';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reset-fortune';

    signatures: resetFortune.Signatures;
  };
  apiName: 'resetFortune';
  type: 'action';
  unsanitizedApiName: 'reset-fortune';
  osdkMetadata: typeof $osdkMetadata;
}

export const resetFortune: resetFortune = {
  apiName: 'resetFortune',
  type: 'action',
  unsanitizedApiName: 'reset-fortune',
  osdkMetadata: $osdkMetadata,
};
