import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WorkerDeployment } from './WorkerDeployment.js';
import type { AgentQualityLoop } from './AgentQualityLoop.js';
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

export namespace QualityGateRun {
  export type PropertyKeys =
    | 'allClearScreenshotPath'
    | 'createdAt'
    | 'desktopScreenshotPath'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'gateStatus'
    | 'governanceStatus'
    | 'mobileScreenshotPath'
    | 'runIdentifier'
    | 'summaryJsonPath'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly agentLoops: AgentQualityLoop.ObjectSet;
    readonly deployment: $SingleLinkAccessor<WorkerDeployment>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllClearScreenshotPath'
     */
    readonly allClearScreenshotPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DesktopScreenshotPath'
     */
    readonly desktopScreenshotPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateStatus'
     */
    readonly gateStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MobileScreenshotPath'
     */
    readonly mobileScreenshotPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunIdentifier'
     */
    readonly runIdentifier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SummaryJsonPath'
     */
    readonly summaryJsonPath: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<QualityGateRun, QualityGateRun.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QualityGateRun.Props = keyof QualityGateRun.Props,
  > = $Osdk.Instance<QualityGateRun, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QualityGateRun.Props = keyof QualityGateRun.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface QualityGateRun extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'QualityGateRun';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: QualityGateRun.ObjectSet;
    props: QualityGateRun.Props;
    linksType: QualityGateRun.Links;
    strictProps: QualityGateRun.StrictProps;
    requiredProps: 'entityId';
    apiName: 'QualityGateRun';
    description: 'A single execution of the quality-gate pipeline for the gameya application.';
    displayName: 'Quality Gate Run';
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
      agentLoops: $ObjectMetadata.Link<AgentQualityLoop, true>;
      deployment: $ObjectMetadata.Link<WorkerDeployment, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllClearScreenshotPath'
       */
      allClearScreenshotPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DesktopScreenshotPath'
       */
      desktopScreenshotPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateStatus'
       */
      gateStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MobileScreenshotPath'
       */
      mobileScreenshotPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunIdentifier'
       */
      runIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SummaryJsonPath'
       */
      summaryJsonPath: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.QualityGateRun';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const QualityGateRun = {
  type: 'object',
  apiName: 'QualityGateRun',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.QualityGateRun',
  },
} satisfies QualityGateRun & { internalDoNotUseMetadata: { rid: string } } as QualityGateRun;
