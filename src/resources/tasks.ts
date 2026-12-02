// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';
import { APIPromiseWithAwaitableTask, wrapAsWaitableResource } from '../lib/polling';

/**
 * Endpoints for managing tasks that have been submitted.
 */
export class Tasks extends APIResource {
  /**
   * Return details about a task. Consumers of this API should not expect updates
   * more frequent than once every five seconds for a given task.
   */
  retrieve(id: string, options?: RequestOptions): APIPromiseWithAwaitableTask<TaskRetrieveResponse> {
    return wrapAsWaitableResource<TaskRetrieveResponse>(this._client)(
      this._client.get(path`/v1/tasks/${id}`, options),
      true,
    );
  }

  /**
   * Tasks that are running, pending, or throttled can be canceled by invoking this
   * method. Invoking this method for other tasks will delete them.
   *
   * Refund eligibility is based on the task status observed by the server during
   * cancellation. If that check observes RUNNING, cancellation does not refund
   * credits. Task execution can advance concurrently with cancellation, so neither a
   * refund nor successful cancellation guarantees that generation stops. A prior GET
   * response reporting PENDING or THROTTLED does not guarantee a refund. Deleting a
   * completed task does not refund its charge.
   *
   * The output data associated with a deleted task will be deleted from persistent
   * storage in accordance with our data retention policy. Aborted and deleted tasks
   * will not be able to be fetched again in the future.
   */
  delete(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/v1/tasks/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

/**
 * A pending task
 */
export type TaskRetrieveResponse =
  | TaskRetrieveResponse.Pending
  | TaskRetrieveResponse.Throttled
  | TaskRetrieveResponse.Cancelled
  | TaskRetrieveResponse.Running
  | TaskRetrieveResponse.Failed
  | TaskRetrieveResponse.Succeeded;

export namespace TaskRetrieveResponse {
  /**
   * A pending task
   */
  export interface Pending {
    /**
     * The ID of the task being returned.
     */
    id: string;

    /**
     * The timestamp that the task was submitted at.
     */
    createdAt: string;

    /**
     * Estimated cost, computed against current pricing.
     */
    estimatedCost: Pending.EstimatedCost;

    status: 'PENDING';
  }

  export namespace Pending {
    /**
     * Estimated cost, computed against current pricing.
     */
    export interface EstimatedCost {
      /**
       * Estimated cost of the generation in credits.
       */
      credits: number;
    }
  }

  /**
   * A throttled task
   */
  export interface Throttled {
    /**
     * The ID of the task being returned.
     */
    id: string;

    /**
     * The timestamp that the task was submitted at.
     */
    createdAt: string;

    /**
     * Estimated cost, computed against current pricing.
     */
    estimatedCost: Throttled.EstimatedCost;

    status: 'THROTTLED';
  }

  export namespace Throttled {
    /**
     * Estimated cost, computed against current pricing.
     */
    export interface EstimatedCost {
      /**
       * Estimated cost of the generation in credits.
       */
      credits: number;
    }
  }

  /**
   * A cancelled or deleted task
   */
  export interface Cancelled {
    /**
     * The ID of the task being returned.
     */
    id: string;

    /**
     * Final cost in credits for a terminal task. Fully refunded tasks report 0; tasks
     * that later returned unused prepaid credits report what remains charged.
     */
    cost: Cancelled.Cost;

    /**
     * The timestamp that the task was submitted at.
     */
    createdAt: string;

    status: 'CANCELLED';
  }

  export namespace Cancelled {
    /**
     * Final cost in credits for a terminal task. Fully refunded tasks report 0; tasks
     * that later returned unused prepaid credits report what remains charged.
     */
    export interface Cost {
      /**
       * Credits charged for this task.
       */
      credits: number;
    }
  }

  /**
   * A running task
   */
  export interface Running {
    /**
     * The ID of the task being returned.
     */
    id: string;

    /**
     * The timestamp that the task was submitted at.
     */
    createdAt: string;

    /**
     * Estimated cost, computed against current pricing.
     */
    estimatedCost: Running.EstimatedCost;

    progress: number;

    status: 'RUNNING';
  }

  export namespace Running {
    /**
     * Estimated cost, computed against current pricing.
     */
    export interface EstimatedCost {
      /**
       * Estimated cost of the generation in credits.
       */
      credits: number;
    }
  }

  /**
   * A failed task
   */
  export interface Failed {
    /**
     * The ID of the task being returned.
     */
    id: string;

    /**
     * Final cost in credits for a terminal task. Fully refunded tasks report 0; tasks
     * that later returned unused prepaid credits report what remains charged.
     */
    cost: Failed.Cost;

    /**
     * The timestamp that the task was submitted at.
     */
    createdAt: string;

    /**
     * A human-friendly reason for the failure. We do not recommend returning this to
     * users directly without adding context.
     */
    failure: string;

    status: 'FAILED';

    /**
     * A machine-readable error code for the failure. See
     * https://docs.dev.runwayml.com/errors/task-failures/ for more information.
     */
    failureCode?: string;
  }

  export namespace Failed {
    /**
     * Final cost in credits for a terminal task. Fully refunded tasks report 0; tasks
     * that later returned unused prepaid credits report what remains charged.
     */
    export interface Cost {
      /**
       * Credits charged for this task.
       */
      credits: number;
    }
  }

  /**
   * A succeeded task
   */
  export interface Succeeded {
    /**
     * The ID of the task being returned.
     */
    id: string;

    /**
     * Final cost in credits for a terminal task. Fully refunded tasks report 0; tasks
     * that later returned unused prepaid credits report what remains charged.
     */
    cost: Succeeded.Cost;

    /**
     * The timestamp that the task was submitted at.
     */
    createdAt: string;

    /**
     * An array of URLs that return the output of the task. These URLs will expire
     * within 24-48 hours; fetch the task again to get fresh URLs. It is expected that
     * you download the assets at these URLs and store them in your own storage system.
     */
    output: Array<string>;

    status: 'SUCCEEDED';

    /**
     * The ads an ad generation task made. Each URI matches the output URL at the same
     * index.
     */
    ads?: Array<Succeeded.Ad>;

    /**
     * Layer details for successful layer decomposition tasks. Each URI matches the
     * output URL at the same index.
     */
    layers?: Array<Succeeded.Layer>;
  }

  export namespace Succeeded {
    /**
     * Final cost in credits for a terminal task. Fully refunded tasks report 0; tasks
     * that later returned unused prepaid credits report what remains charged.
     */
    export interface Cost {
      /**
       * Credits charged for this task.
       */
      credits: number;
    }

    export interface Ad {
      /**
       * Which version this is, such as "9:16, Spanish".
       */
      label: string;

      mediaType: 'image' | 'video';

      /**
       * An ephemeral URL for this ad, matching output at the same index.
       */
      uri: string;

      durationSeconds?: number;

      height?: number;

      /**
       * The post copy to run with the ad, when there is any.
       */
      postText?: string;

      width?: number;
    }

    export interface Layer {
      /**
       * An ephemeral URL for this layer, matching output at the same index.
       */
      uri: string;

      /**
       * The layer bounds in absolute and normalized coordinates, when returned by the
       * model provider.
       */
      boundingBox?: Layer.BoundingBox;

      /**
       * The layer filename.
       */
      name?: string;

      /**
       * The layer stacking order returned by the model provider.
       */
      zIndex?: number;
    }

    export namespace Layer {
      /**
       * The layer bounds in absolute and normalized coordinates, when returned by the
       * model provider.
       */
      export interface BoundingBox {
        absolute: Array<number>;

        normalized: Array<number>;
      }
    }
  }
}

export declare namespace Tasks {
  export { type TaskRetrieveResponse as TaskRetrieveResponse };
}
