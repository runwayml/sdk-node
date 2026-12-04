// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { RequestOptions } from '../../internal/request-options';
import { APIPromiseWithAwaitableTask, wrapAsWaitableResource } from '../../lib/polling';

export class Mesh extends APIResource {
  /**
   * Generate a GLB mesh using a saved Model Router config.
   */
  create(body: MeshCreateParams, options?: RequestOptions): APIPromiseWithAwaitableTask<MeshCreateResponse> {
    return wrapAsWaitableResource<MeshCreateResponse>(this._client)(
      this._client.post('/v1/generate/mesh', { body, ...options }),
    );
  }
}

export interface MeshCreateResponse {
  /**
   * The ID of the created task. Poll GET /v1/tasks/:id for the result.
   */
  id: string;

  /**
   * Metadata describing which model the router selected and why.
   */
  routing: MeshCreateResponse.Routing;
}

export namespace MeshCreateResponse {
  /**
   * Metadata describing which model the router selected and why.
   */
  export interface Routing {
    /**
     * The slug of the router config that was applied to this request.
     */
    configId: string;

    /**
     * Estimated cost, computed against current pricing.
     */
    estimatedCost: Routing.EstimatedCost;

    /**
     * The public name of the model the router selected.
     */
    model: string;

    /**
     * The provider of the selected model.
     */
    provider: string;

    resolvedInput: Routing.ResolvedInput;

    /**
     * The resolved config settings the router used for this request.
     */
    resolvedSettings: Routing.ResolvedSettings;

    /**
     * Present only when the config enables fallback.onCapacity and capacity affected
     * this request.
     */
    capacityFallback?: Routing.CapacityFallback;
  }

  export namespace Routing {
    /**
     * Estimated cost, computed against current pricing.
     */
    export interface EstimatedCost {
      /**
       * Estimated cost of the generation in credits.
       */
      credits: number;
    }

    export interface ResolvedInput {
      outputFormat: 'glb';
    }

    /**
     * The resolved config settings the router used for this request.
     */
    export interface ResolvedSettings {
      /**
       * The single optimization preference the config selected, used as the soft
       * weighting when scoring eligible models.
       */
      optimizeFor: 'cost' | 'latency' | 'quality';

      /**
       * The applied maximum credits per generation for this request's modality, or null
       * if the config sets no ceiling.
       */
      priceCeiling: number | null;
    }

    /**
     * Present only when the config enables fallback.onCapacity and capacity affected
     * this request.
     */
    export interface CapacityFallback {
      /**
       * True when every eligible model was at its concurrency limit, so the best-ranked
       * model was used and the task will queue.
       */
      allExhausted: boolean;

      /**
       * Eligible models that were considered for this request but not selected because
       * this account is at its concurrency limit for them.
       */
      skipped: Array<string>;
    }
  }
}

export interface MeshCreateParams {
  /**
   * The slug of a saved Model Router config to route this request with.
   */
  configId: string;

  /**
   * Generate a GLB mesh from either text or views of the same object, not both.
   */
  input: MeshCreateParams.FromText | MeshCreateParams.FromReferenceImages;
}

export namespace MeshCreateParams {
  export interface FromText {
    promptText: string;

    autoSize?: boolean;

    /**
     * Maximum face count: 1,500,000 with standard geometry or 2,000,000 with detailed
     * geometry.
     */
    faceLimit?: number;

    geometryQuality?: 'standard' | 'detailed';

    imageSeed?: number;

    modelSeed?: number;

    orientation?: 'default' | 'align_image';

    pbr?: boolean;

    referenceImages?: unknown;

    texture?: boolean;

    textureAlignment?: 'original_image' | 'geometry';

    textureQuality?: 'standard' | 'detailed';

    textureSeed?: number;
  }

  export interface FromReferenceImages {
    referenceImages: Array<FromReferenceImages.ReferenceImage>;

    autoSize?: boolean;

    /**
     * Maximum face count: 1,500,000 with standard geometry or 2,000,000 with detailed
     * geometry.
     */
    faceLimit?: number;

    geometryQuality?: 'standard' | 'detailed';

    imageSeed?: number;

    modelSeed?: number;

    orientation?: 'default' | 'align_image';

    pbr?: boolean;

    promptText?: unknown;

    texture?: boolean;

    textureAlignment?: 'original_image' | 'geometry';

    textureQuality?: 'standard' | 'detailed';

    textureSeed?: number;
  }

  export namespace FromReferenceImages {
    export interface ReferenceImage {
      /**
       * A HTTPS URL, Runway upload URI, or base64 data URI (e.g.
       * `data:image/png;base64,...`, up to 5MB) containing an encoded image. See
       * [our docs](/assets/inputs#images) on image inputs for more information.
       */
      uri: string;

      type?: 'front' | 'left' | 'back' | 'right';
    }
  }
}

export declare namespace Mesh {
  export { type MeshCreateResponse as MeshCreateResponse, type MeshCreateParams as MeshCreateParams };
}
