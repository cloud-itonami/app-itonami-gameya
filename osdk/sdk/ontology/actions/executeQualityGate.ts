import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeQualityGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allClearScreenshotPath: {
      displayName: 'AllClearScreenshotPath';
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
    desktopScreenshotPath: {
      displayName: 'DesktopScreenshotPath';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateStatus: {
      displayName: 'GateStatus';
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
    mobileScreenshotPath: {
      displayName: 'MobileScreenshotPath';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runIdentifier: {
      displayName: 'RunIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    summaryJsonPath: {
      displayName: 'SummaryJsonPath';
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
   * Runs the quality-gate.mjs script to capture desktop, mobile, and all-clear screenshots and produce a summary JSON.
   */
  export interface Params {
    readonly allClearScreenshotPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly desktopScreenshotPath: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateStatus: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mobileScreenshotPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly runIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly summaryJsonPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the quality-gate.mjs script to capture desktop, mobile, and all-clear screenshots and produce a summary JSON.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeQualityGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeQualityGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the quality-gate.mjs script to capture desktop, mobile, and all-clear screenshots and produce a summary JSON.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [allClearScreenshotPath]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} desktopScreenshotPath
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateStatus
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [mobileScreenshotPath]
 * @param {ActionParam.PrimitiveType<"string">} runIdentifier
 * @param {ActionParam.PrimitiveType<"string">} [summaryJsonPath]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeQualityGate extends ActionDefinition<executeQualityGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeQualityGate';
    description: 'Runs the quality-gate.mjs script to capture desktop, mobile, and all-clear screenshots and produce a summary JSON.';
    displayName: 'Execute Quality Gate';
    modifiedEntities: {
      QualityGateRun: {
        created: true;
        modified: false;
      };
    };
    parameters: executeQualityGate.ParamsDefinition;
    rid: 'ri.action.execute-quality-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-quality-gate';

    signatures: executeQualityGate.Signatures;
  };
  apiName: 'executeQualityGate';
  type: 'action';
  unsanitizedApiName: 'execute-quality-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeQualityGate: executeQualityGate = {
  apiName: 'executeQualityGate',
  type: 'action',
  unsanitizedApiName: 'execute-quality-gate',
  osdkMetadata: $osdkMetadata,
};
