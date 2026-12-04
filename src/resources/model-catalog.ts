// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

export class ModelCatalog extends APIResource {
  /**
   * List the endpoints and `model` values the organization associated with the API
   * key has access to, grouped by model. An entry is `available` when model
   * admission, the check a request makes on its `model` value before reading the
   * body, accepts that value on that endpoint for the organization now, and `gated`
   * with a reason when admission refuses it for a workspace policy or because the
   * task it runs has been retired. A `model` value admission refuses for any other
   * reason, such as no access or a release that has not reached the organization,
   * has no entry. Deprecated and retired `model` values have no entry, and a request
   * for a retired one is refused with a sunset error. A `model` value not yet
   * announced has an entry only when admission accepts it, listed in
   * `ungroupedEntries` and never `gated`. Checks that depend on the caller, the
   * request or the moment run afterwards, at submission, and refuse with their own
   * errors: the caller's region, the organization's country lock, daily task limits,
   * credits, and provider outages.
   */
  list(options?: RequestOptions): APIPromise<ModelCatalogListResponse> {
    return this._client.get('/v1/model_catalog', options);
  }
}

export interface ModelCatalogListResponse {
  /**
   * The models the organization has access to, with an entry per endpoint and
   * `model` value. A `model` value admission refuses on an endpoint for a reason
   * other than a workspace policy or a retired task, such as no access, has no
   * entry. Deprecated and retired `model` values have no entry, and neither does a
   * `model` value not yet announced that admission refuses.
   */
  models: Array<ModelCatalogListResponse.Model>;

  schemaVersion: 1;

  /**
   * Entries for `model` values that belong to no model listed in `models`, including
   * every `model` value not yet announced.
   */
  ungroupedEntries: Array<ModelCatalogListResponse.UngroupedEntry>;
}

export namespace ModelCatalogListResponse {
  /**
   * A model, with the endpoints and `model` values that request it.
   */
  export interface Model {
    /**
     * The model's catalog identifier.
     */
    id: string;

    /**
     * Each endpoint and `model` value for this model, each answered on its own.
     */
    entries: Array<Model.Entry>;

    /**
     * The kind of media the model produces.
     */
    medium: 'image' | 'video' | 'audio' | 'mesh';

    /**
     * The model's display name.
     */
    name: string;
  }

  export namespace Model {
    /**
     * A `model` value one endpoint accepts, and whether the organization may request
     * it there.
     */
    export interface Entry {
      /**
       * The endpoint path that accepts this `model` value.
       */
      path: string;

      /**
       * The value to send as `model` in a request to `path`.
       */
      requestName: string;

      /**
       * `available` when model admission accepts this `model` value on this endpoint for
       * the organization now. `gated` when admission refuses it for a workspace policy
       * or because the task it runs has been retired, explained in `reason`; a `model`
       * value not yet announced is never `gated`. Admission does not cover the checks a
       * request meets later at submission, which refuse with their own errors.
       */
      state: 'available' | 'gated';

      /**
       * Why a request for a gated model would be refused.
       */
      reason?: string;

      /**
       * A stable code for `reason` on a gated entry, for clients that write their own
       * message. Known codes: `sunset` when admission refuses because the task it runs
       * has been retired; `admin_disabled`, `runway_disabled`, `not_purchased` or
       * `region_restricted` when a workspace policy refuses it (`runway_disabled` when
       * Runway turned the model off for the workspace and its admins cannot turn it on).
       * New codes may be added; treat a code you do not recognize as absent and show
       * `reason`.
       */
      reasonCode?: string;
    }
  }

  /**
   * A `model` value one endpoint accepts, and whether the organization may request
   * it there.
   */
  export interface UngroupedEntry {
    /**
     * The endpoint path that accepts this `model` value.
     */
    path: string;

    /**
     * The value to send as `model` in a request to `path`.
     */
    requestName: string;

    /**
     * `available` when model admission accepts this `model` value on this endpoint for
     * the organization now. `gated` when admission refuses it for a workspace policy
     * or because the task it runs has been retired, explained in `reason`; a `model`
     * value not yet announced is never `gated`. Admission does not cover the checks a
     * request meets later at submission, which refuse with their own errors.
     */
    state: 'available' | 'gated';

    /**
     * Why a request for a gated model would be refused.
     */
    reason?: string;

    /**
     * A stable code for `reason` on a gated entry, for clients that write their own
     * message. Known codes: `sunset` when admission refuses because the task it runs
     * has been retired; `admin_disabled`, `runway_disabled`, `not_purchased` or
     * `region_restricted` when a workspace policy refuses it (`runway_disabled` when
     * Runway turned the model off for the workspace and its admins cannot turn it on).
     * New codes may be added; treat a code you do not recognize as absent and show
     * `reason`.
     */
    reasonCode?: string;
  }
}

export declare namespace ModelCatalog {
  export { type ModelCatalogListResponse as ModelCatalogListResponse };
}
