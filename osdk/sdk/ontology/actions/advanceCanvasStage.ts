import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceCanvasStage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canvasLoopFrameCount: {
      displayName: 'CanvasLoopFrameCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isStageUnlocked: {
      displayName: 'IsStageUnlocked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    stageIdentifier: {
      displayName: 'StageIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stageName: {
      displayName: 'StageName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stageNumber: {
      displayName: 'StageNumber';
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
   * Progresses to the next stage in the three-stage side-scroller, unlocking the subsequent stage if the current one is cleared.
   */
  export interface Params {
    readonly canvasLoopFrameCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStageUnlocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly stageIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly stageName: ActionParam.PrimitiveType<'string'>;

    readonly stageNumber: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Progresses to the next stage in the three-stage side-scroller, unlocking the subsequent stage if the current one is cleared.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceCanvasStage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceCanvasStage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Progresses to the next stage in the three-stage side-scroller, unlocking the subsequent stage if the current one is cleared.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [canvasLoopFrameCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isStageUnlocked]
 * @param {ActionParam.PrimitiveType<"string">} stageIdentifier
 * @param {ActionParam.PrimitiveType<"string">} stageName
 * @param {ActionParam.PrimitiveType<"integer">} stageNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceCanvasStage extends ActionDefinition<advanceCanvasStage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceCanvasStage';
    description: 'Progresses to the next stage in the three-stage side-scroller, unlocking the subsequent stage if the current one is cleared.';
    displayName: 'Advance Canvas Stage';
    modifiedEntities: {
      CanvasRenderStage: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceCanvasStage.ParamsDefinition;
    rid: 'ri.action.advance-canvas-stage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-canvas-stage';

    signatures: advanceCanvasStage.Signatures;
  };
  apiName: 'advanceCanvasStage';
  type: 'action';
  unsanitizedApiName: 'advance-canvas-stage';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceCanvasStage: advanceCanvasStage = {
  apiName: 'advanceCanvasStage',
  type: 'action',
  unsanitizedApiName: 'advance-canvas-stage',
  osdkMetadata: $osdkMetadata,
};
