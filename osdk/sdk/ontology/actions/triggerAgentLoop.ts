import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triggerAgentLoop {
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
    isLoopComplete: {
      displayName: 'IsLoopComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    iterationCount: {
      displayName: 'IterationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    lastPayloadHash: {
      displayName: 'LastPayloadHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    loopIdentifier: {
      displayName: 'LoopIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maxIterations: {
      displayName: 'MaxIterations';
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
   * Initiates a LangGraph agent-driven quality improvement loop via the /xrpc/ endpoint.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLoopComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iterationCount: ActionParam.PrimitiveType<'integer'>;

    readonly lastPayloadHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly lastRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly loopIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly maxIterations: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a LangGraph agent-driven quality improvement loop via the /xrpc/ endpoint.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triggerAgentLoop.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triggerAgentLoop.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a LangGraph agent-driven quality improvement loop via the /xrpc/ endpoint.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isLoopComplete]
 * @param {ActionParam.PrimitiveType<"integer">} iterationCount
 * @param {ActionParam.PrimitiveType<"string">} [lastPayloadHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunAt]
 * @param {ActionParam.PrimitiveType<"string">} loopIdentifier
 * @param {ActionParam.PrimitiveType<"integer">} maxIterations
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface triggerAgentLoop extends ActionDefinition<triggerAgentLoop.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerAgentLoop';
    description: 'Initiates a LangGraph agent-driven quality improvement loop via the /xrpc/ endpoint.';
    displayName: 'Trigger Agent Loop';
    modifiedEntities: {
      AgentQualityLoop: {
        created: true;
        modified: false;
      };
    };
    parameters: triggerAgentLoop.ParamsDefinition;
    rid: 'ri.action.trigger-agent-loop';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trigger-agent-loop';

    signatures: triggerAgentLoop.Signatures;
  };
  apiName: 'triggerAgentLoop';
  type: 'action';
  unsanitizedApiName: 'trigger-agent-loop';
  osdkMetadata: typeof $osdkMetadata;
}

export const triggerAgentLoop: triggerAgentLoop = {
  apiName: 'triggerAgentLoop',
  type: 'action',
  unsanitizedApiName: 'trigger-agent-loop',
  osdkMetadata: $osdkMetadata,
};
