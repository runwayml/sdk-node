// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { RequestOptions } from '../internal/request-options';
import { APIPromiseWithAwaitableTask, wrapAsWaitableResource } from '../lib/polling';

/**
 * These endpoints all kick off tasks to create generations.
 */
export class TextToMesh extends APIResource {
  /**
   * Generate a GLB mesh from a text description.
   */
  create(
    body: TextToMeshCreateParams,
    options?: RequestOptions,
  ): APIPromiseWithAwaitableTask<TextToMeshCreateResponse> {
    return wrapAsWaitableResource<TextToMeshCreateResponse>(this._client)(
      this._client.post('/v1/text_to_mesh', { body, ...options }),
    );
  }
}

export interface TextToMeshCreateResponse {
  /**
   * The ID of the task that was created. Use this to retrieve the task later.
   */
  id: string;

  /**
   * The maximum credits this task may charge. The final amount may be lower after
   * the task completes.
   */
  estimatedCost: TextToMeshCreateResponse.EstimatedCost;
}

export namespace TextToMeshCreateResponse {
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

export type TextToMeshCreateParams =
  | TextToMeshCreateParams.Tripo3dH3_1
  | TextToMeshCreateParams.Hunyuan3d3_1Pro;

export declare namespace TextToMeshCreateParams {
  export interface Tripo3dH3_1 {
    model: 'tripo3d_h3_1';

    promptText: string;

    /**
     * Estimate the physical size of the object.
     */
    autoSize?: boolean;

    /**
     * The maximum number of faces in the generated mesh.
     */
    faceLimit?: number;

    geometryQuality?: 'standard' | 'detailed';

    imageSeed?: number;

    modelSeed?: number;

    /**
     * Generate physically based materials for the mesh.
     */
    pbr?: boolean;

    /**
     * Generate textures for the mesh. PBR also enables textures.
     */
    texture?: boolean;

    textureQuality?: 'standard' | 'detailed';

    textureSeed?: number;
  }

  export interface Hunyuan3d3_1Pro {
    model: 'hunyuan_3d_3_1_pro';

    promptText: string;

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
}

export declare namespace TextToMesh {
  export {
    type TextToMeshCreateResponse as TextToMeshCreateResponse,
    type TextToMeshCreateParams as TextToMeshCreateParams,
  };
}
