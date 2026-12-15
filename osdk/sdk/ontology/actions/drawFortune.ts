import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace drawFortune {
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
   * Draws a fortune from a shrine using crypto.getRandomValues with rejection sampling to ensure uniform selection proportional to weights. Enforces one draw per person per shrine per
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
     * Draws a fortune from a shrine using crypto.getRandomValues with rejection sampling to ensure uniform selection proportional to weights. Enforces one draw per person per shrine per
     */
    applyAction<OP extends ApplyActionOptions>(
      args: drawFortune.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<drawFortune.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Draws a fortune from a shrine using crypto.getRandomValues with rejection sampling to ensure uniform selection proportional to weights. Enforces one draw per person per shrine per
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
export interface drawFortune extends ActionDefinition<drawFortune.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'drawFortune';
    description: 'Draws a fortune from a shrine using crypto.getRandomValues with rejection sampling to ensure uniform selection proportional to weights. Enforces one draw per person per shrine per';
    displayName: 'Draw Fortune';
    modifiedEntities: {
      FortuneRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: drawFortune.ParamsDefinition;
    rid: 'ri.action.draw-fortune';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'draw-fortune';

    signatures: drawFortune.Signatures;
  };
  apiName: 'drawFortune';
  type: 'action';
  unsanitizedApiName: 'draw-fortune';
  osdkMetadata: typeof $osdkMetadata;
}

export const drawFortune: drawFortune = {
  apiName: 'drawFortune',
  type: 'action',
  unsanitizedApiName: 'draw-fortune',
  osdkMetadata: $osdkMetadata,
};
