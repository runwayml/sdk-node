// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { RequestOptions } from '../internal/request-options';
import { APIPromiseWithAwaitableTask, wrapAsWaitableResource } from '../lib/polling';

/**
 * These endpoints all kick off tasks to create generations.
 */
export class ImageToMesh extends APIResource {
  /**
   * Generate a GLB mesh from one image or ordered views of the same object.
   *
   * @example
   * ```ts
   * const imageToMesh = await client.imageToMesh.create({
   *   imageUri: 'https://example.com/image.jpg',
   *   model: 'trellis_2',
   * });
   * ```
   */
  create(
    body: ImageToMeshCreateParams,
    options?: RequestOptions,
  ): APIPromiseWithAwaitableTask<ImageToMeshCreateResponse> {
    return wrapAsWaitableResource<ImageToMeshCreateResponse>(this._client)(
      this._client.post('/v1/image_to_mesh', { body, ...options }),
    );
  }
}

export interface ImageToMeshCreateResponse {
  /**
   * The ID of the task that was created. Use this to retrieve the task later.
   */
  id: string;

  /**
   * The maximum credits this task may charge. The final amount may be lower after
   * the task completes.
   */
  estimatedCost: ImageToMeshCreateResponse.EstimatedCost;
}

export namespace ImageToMeshCreateResponse {
  /**
   * The maximum credits this task may charge. The final amount may be lower after
   * the task completes.
   */
  export interface EstimatedCost {
    /**
     * Estimated cost of the generation in credits.
     */
    credits: number;
  }
}

export type ImageToMeshCreateParams =
  | ImageToMeshCreateParams.Tripo3dH3_1
  | ImageToMeshCreateParams.Hunyuan3d3_1Pro
  | ImageToMeshCreateParams.Trellis2;

export declare namespace ImageToMeshCreateParams {
  export interface Tripo3dH3_1 {
    model: 'tripo3d_h3_1';

    referenceImages: Array<Tripo3dH3_1.ReferenceImage>;

    /**
     * Estimate the physical size of the object.
     */
    autoSize?: boolean;

    /**
     * The maximum number of faces in the generated mesh.
     */
    faceLimit?: number;

    geometryQuality?: 'standard' | 'detailed';

    modelSeed?: number;

    orientation?: 'default' | 'align_image';

    /**
     * Generate physically based materials for the mesh.
     */
    pbr?: boolean;

    /**
     * Generate textures for the mesh. PBR also enables textures.
     */
    texture?: boolean;

    textureAlignment?: 'original_image' | 'geometry';

    textureQuality?: 'standard' | 'detailed';

    textureSeed?: number;
  }

  export namespace Tripo3dH3_1 {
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

  export interface Hunyuan3d3_1Pro {
    model: 'hunyuan_3d_3_1_pro';

    referenceImages: Array<Hunyuan3d3_1Pro.ReferenceImage>;

    /**
     * Generate physically based materials for a textured model.
     */
    enablePbr?: boolean;

    /**
     * The target number of faces in the generated mesh.
     */
    faceCount?: number;

    /**
     * Generate a textured model or geometry without textures.
     */
    generateType?: 'Normal' | 'Geometry';
  }

  export namespace Hunyuan3d3_1Pro {
    export interface ReferenceImage {
      /**
       * A HTTPS URL, Runway upload URI, or base64 data URI (e.g.
       * `data:image/png;base64,...`, up to 5MB) containing an encoded image. See
       * [our docs](/assets/inputs#images) on image inputs for more information.
       */
      uri: string;

      type?: 'front' | 'back' | 'left' | 'right' | 'top' | 'bottom' | 'left_front' | 'right_front';
    }
  }

  export interface Trellis2 {
    /**
     * A HTTPS URL, Runway upload URI, or base64 data URI (e.g.
     * `data:image/png;base64,...`, up to 5MB) containing an encoded image. See
     * [our docs](/assets/inputs#images) on image inputs for more information.
     */
    imageUri: string;

    model: 'trellis_2';

    decimationTarget?: number;

    remesh?: boolean;

    resolution?: 512 | 1024 | 1536;

    seed?: number;

    textureSize?: 1024 | 2048 | 4096;
  }
}

export declare namespace ImageToMesh {
  export {
    type ImageToMeshCreateResponse as ImageToMeshCreateResponse,
    type ImageToMeshCreateParams as ImageToMeshCreateParams,
  };
}
