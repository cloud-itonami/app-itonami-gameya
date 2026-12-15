import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployWorkerArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bundleSizeBytes: {
      displayName: 'BundleSizeBytes';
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
    deployedAt: {
      displayName: 'DeployedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    deploymentIdentifier: {
      displayName: 'DeploymentIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    entryPointPath: {
      displayName: 'EntryPointPath';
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
    isDeployed: {
      displayName: 'IsDeployed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    workerName: {
      displayName: 'WorkerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Pushes the app.ts bundle to Cloudflare Workers, updating the deployment record with the new bundle size and timestamp.
   */
  export interface Params {
    readonly bundleSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly deploymentIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryPointPath: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeployed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Pushes the app.ts bundle to Cloudflare Workers, updating the deployment record with the new bundle size and timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployWorkerArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployWorkerArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Pushes the app.ts bundle to Cloudflare Workers, updating the deployment record with the new bundle size and timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [bundleSizeBytes]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deployedAt]
 * @param {ActionParam.PrimitiveType<"string">} deploymentIdentifier
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entryPointPath
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeployed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerName
 */
export interface deployWorkerArtifact extends ActionDefinition<deployWorkerArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployWorkerArtifact';
    description: 'Pushes the app.ts bundle to Cloudflare Workers, updating the deployment record with the new bundle size and timestamp.';
    displayName: 'Deploy Worker Artifact';
    modifiedEntities: {
      WorkerDeployment: {
        created: true;
        modified: false;
      };
    };
    parameters: deployWorkerArtifact.ParamsDefinition;
    rid: 'ri.action.deploy-worker-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-worker-artifact';

    signatures: deployWorkerArtifact.Signatures;
  };
  apiName: 'deployWorkerArtifact';
  type: 'action';
  unsanitizedApiName: 'deploy-worker-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployWorkerArtifact: deployWorkerArtifact = {
  apiName: 'deployWorkerArtifact',
  type: 'action',
  unsanitizedApiName: 'deploy-worker-artifact',
  osdkMetadata: $osdkMetadata,
};
