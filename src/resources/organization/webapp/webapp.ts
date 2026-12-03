// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as AuditLogsAPI from './audit-logs';
import {
  AuditLogListParams,
  AuditLogListResponse,
  AuditLogListResponsesCursorPage,
  AuditLogRetrieveParams,
  AuditLogRetrieveResponse,
  AuditLogs,
} from './audit-logs';
import { CursorPage, type CursorPageParams, PagePromise } from '../../../core/pagination';
import { RequestOptions } from '../../../internal/request-options';

export class Webapp extends APIResource {
  auditLogs: AuditLogsAPI.AuditLogs = new AuditLogsAPI.AuditLogs(this._client);

  /**
   * List the members of the linked Runway workspaces you administer, one row per
   * member per workspace, including pending invites and members who were removed.
   * Ordered by `membershipId`. Authorized via the account link between this API
   * project and the workspace.
   */
  listMembers(
    query: WebappListMembersParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<WebappListMembersResponsesCursorPage, WebappListMembersResponse> {
    return this._client.getAPIList('/v1/organization/webapp/members', CursorPage<WebappListMembersResponse>, {
      query,
      ...options,
    });
  }

  /**
   * List per-generation credit-usage rows for the linked Runway workspaces you
   * administer, newest first. Unlike `/v1/organization/usage` (this API project's
   * own usage), this reports usage from the workspace linked to this API project.
   * Authorized via that account link.
   */
  listUsage(
    query: WebappListUsageParams,
    options?: RequestOptions,
  ): PagePromise<WebappListUsageResponsesCursorPage, WebappListUsageResponse> {
    return this._client.getAPIList('/v1/organization/webapp/usage', CursorPage<WebappListUsageResponse>, {
      query,
      ...options,
    });
  }
}

export type WebappListMembersResponsesCursorPage = CursorPage<WebappListMembersResponse>;

export type WebappListUsageResponsesCursorPage = CursorPage<WebappListUsageResponse>;

export interface WebappListMembersResponse {
  /**
   * Why the membership is `deactivated`. `removed`: the member was removed from the
   * workspace. `invite_ended`: the invite was declined or revoked, which are
   * recorded the same way. `suspended`: the user is suspended. `null` unless
   * `status` is `deactivated`.
   */
  deactivationReason: 'removed' | 'invite_ended' | 'suspended' | null;

  /**
   * Approximately when the member was removed, or the invite was declined or
   * revoked: the membership's last change. `null` when the membership was not ended,
   * including for a suspended user.
   */
  deprovisionedAt: string | null;

  /**
   * Email of the member, or the email the invite was sent to.
   */
  email: string;

  /**
   * Last UTC date the member used Runway, on the web or mobile app and in any
   * workspace. `null` when they never accepted the invite or have no recorded
   * activity.
   */
  lastActiveDate: string | null;

  /**
   * Unique ID of the membership. Stable across requests, so use it to update a
   * member's row between pulls.
   */
  membershipId: number;

  /**
   * When the member was added, or when the invite was sent.
   */
  provisionedAt: string;

  /**
   * Role in the workspace. `non-generating-admin` is a Billing Admin.
   */
  role: 'viewer' | 'editor' | 'admin' | 'non-generating-admin';

  /**
   * `active`: a member of the workspace. `invited`: invited, and the invite is not
   * accepted yet. `deactivated`: no longer a member; `deactivationReason` says why.
   */
  status: 'active' | 'invited' | 'deactivated';

  /**
   * ID of the member's Runway user. It doesn't change when their email does. `null`
   * for an invite to an email with no Runway account yet.
   */
  userId: number | null;

  /**
   * ID of the workspace.
   */
  workspaceId: number;

  /**
   * Name of the workspace.
   */
  workspaceName: string;
}

export interface WebappListUsageResponse {
  /**
   * Credits charged for this generation.
   */
  credits: number;

  /**
   * Email of the user who generated.
   */
  email: string;

  /**
   * Number of output files the generation returned, including ones the user later
   * deleted and excluding attachments such as playable proxies. Copying an output
   * into a project can raise it. 0 when it returned no files, for example while it
   * runs or after it failed. `null` when `taskId` is null or the generation no
   * longer exists.
   */
  outputCount: number | null;

  /**
   * Media type of the generation's output: one of the listed values, which won't be
   * remapped. Agent sandbox sessions report `file`. `null` when `taskId` is null,
   * the generation no longer exists, or the type wasn't recorded.
   */
  outputType:
    | 'image'
    | 'video'
    | 'text'
    | 'file'
    | 'audio'
    | 'font'
    | 'model'
    | 'project'
    | 'mesh'
    | 'cloud'
    | 'splat'
    | null;

  /**
   * ID of the Runway web app project the generation was made in (not this API
   * project). `null` when no project is recorded for it, which includes generations
   * made outside a project, generations made before project tracking was rolled out
   * (late May to mid-August 2026), and rows with a null `taskId`.
   */
  projectId: string | null;

  /**
   * Current name of that project, so it changes when the project is renamed (group
   * by `projectId`). Still returned after the project is archived or deleted. `null`
   * when `projectId` is null.
   */
  projectName: string | null;

  /**
   * Current status of the generation when you request it, so it can change between
   * pulls (upsert on `transactionId`). A refund row doesn't mean the generation
   * failed. `null` when `taskId` is null or the generation no longer exists.
   */
  status: 'PENDING' | 'THROTTLED' | 'RUNNING' | 'FAILED' | 'SUCCEEDED' | 'CANCELLED' | null;

  /**
   * ID of the generation this row belongs to. A charge and its refunds share it.
   * `null` for App Studio usage, which has no generation.
   */
  taskId: string | null;

  /**
   * When the generation was charged.
   */
  timestamp: string;

  /**
   * Model/task display name for the generation.
   */
  tool: string;

  /**
   * Unique ID of the credit transaction behind this row. Stable across requests, so
   * use it to deduplicate overlapping pulls.
   */
  transactionId: string;

  /**
   * Whether the row is a credit charge for a generation or a task refund (negative
   * credits).
   */
  type: 'charge' | 'refund';

  /**
   * Unit of `credits`. Always `credits`.
   */
  unit: 'credits';

  /**
   * ID of the user who generated.
   */
  userId: number;

  /**
   * ID of the owning workspace.
   */
  workspaceId: number;

  /**
   * Name of the owning workspace.
   */
  workspaceName: string;
}

export interface WebappListMembersParams extends CursorPageParams {
  /**
   * Organization to report on. Optional when this API project is linked to a single
   * organization; required when it is linked to more than one. If it is missing
   * then, the 400 response lists the IDs and names of the linked organizations in
   * `details.organizations`.
   */
  organizationId?: string;

  /**
   * Restrict results to these workspace IDs, as a comma-separated list of up to 50
   * IDs. Defaults to every workspace you administer in the organization.
   */
  workspaceIds?: string;
}

export interface WebappListUsageParams extends CursorPageParams {
  /**
   * Start of the time window (inclusive), ISO-8601 datetime or date. A date means
   * midnight UTC.
   */
  from: (string & {}) | (string & {});

  /**
   * End of the time window (exclusive), ISO-8601 datetime or date. A date means
   * midnight UTC, so `to=2026-08-01` covers all of July 31. A `cursor` can only
   * narrow this window, never extend it past `to`.
   */
  to: (string & {}) | (string & {});

  /**
   * Organization to report on. Optional when this API project is linked to a single
   * organization; required when it is linked to more than one. If it is missing
   * then, the 400 response lists the IDs and names of the linked organizations in
   * `details.organizations`.
   */
  organizationId?: string;

  /**
   * Restrict results to these workspace IDs, as a comma-separated list. Defaults to
   * every workspace you administer in the organization.
   */
  workspaceIds?: string;
}

Webapp.AuditLogs = AuditLogs;

export declare namespace Webapp {
  export {
    type WebappListMembersResponse as WebappListMembersResponse,
    type WebappListUsageResponse as WebappListUsageResponse,
    type WebappListMembersResponsesCursorPage as WebappListMembersResponsesCursorPage,
    type WebappListUsageResponsesCursorPage as WebappListUsageResponsesCursorPage,
    type WebappListMembersParams as WebappListMembersParams,
    type WebappListUsageParams as WebappListUsageParams,
  };

  export {
    AuditLogs as AuditLogs,
    type AuditLogRetrieveResponse as AuditLogRetrieveResponse,
    type AuditLogListResponse as AuditLogListResponse,
    type AuditLogListResponsesCursorPage as AuditLogListResponsesCursorPage,
    type AuditLogRetrieveParams as AuditLogRetrieveParams,
    type AuditLogListParams as AuditLogListParams,
  };
}
