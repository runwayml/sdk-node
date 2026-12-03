// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { RequestOptions } from '../internal/request-options';
import { Uploadable } from '../internal/uploads';
import { toFile } from '../internal/to-file';
import type { Fetch } from '../internal/builtin-types';
import * as Errors from '../core/error';
import { castToError } from '../internal/errors';
import { sleep } from '../internal/utils/sleep';

interface RunwayUploadStartedResponse {
  runwayUri: string;
  uploadUrl: string;
  fields: Record<string, string>;
}

/**
 * Mirrors the status codes the client retries for API requests.
 */
function isRetryableStatus(status: number): boolean {
  return status === 408 || status === 409 || status === 429 || status >= 500;
}

function isRetryableUploadError(error: unknown): boolean {
  if (error instanceof Errors.APIConnectionError) {
    // Includes APIConnectionTimeoutError.
    return true;
  }
  return error instanceof Errors.APIError && error.status !== undefined && isRetryableStatus(error.status);
}

/**
 * Same exponential backoff with jitter as the client's API request retries.
 */
function retryDelayMillis(retryCount: number): number {
  const initialRetryDelay = 0.5;
  const maxRetryDelay = 8.0;
  const sleepSeconds = Math.min(initialRetryDelay * Math.pow(2, retryCount), maxRetryDelay);
  const jitter = 1 - Math.random() * 0.25;
  return sleepSeconds * jitter * 1000;
}

/**
 * Uploads the file to the pre-signed storage URL, retrying on connection
 * errors, timeouts, and retryable status codes. The pre-signed POST can be
 * re-sent until its policy expires, so retries reuse the same URL and fields.
 */
async function uploadFileToStorageWithRetries(
  uploadUrl: string,
  fields: Record<string, string>,
  file: File,
  fileMetadata: string | undefined,
  timeout: number | undefined,
  fetch: Fetch,
  maxRetries: number,
): Promise<void> {
  for (let retryCount = 0; ; retryCount++) {
    try {
      await uploadFileToStorage(uploadUrl, fields, file, fileMetadata, timeout, fetch);
      return;
    } catch (error) {
      if (retryCount >= maxRetries || !isRetryableUploadError(error)) {
        throw error;
      }
      await sleep(retryDelayMillis(retryCount));
    }
  }
}

async function uploadFileToStorage(
  uploadUrl: string,
  fields: Record<string, string>,
  file: File,
  fileMetadata: string | undefined,
  timeout: number | undefined,
  fetch: Fetch,
): Promise<void> {
  const formData = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    formData.append(key, value);
  }
  if (fileMetadata !== undefined) {
    formData.append('metadata', fileMetadata);
  }
  formData.append('file', file);

  const controller = new AbortController();
  const timeoutId = timeout ? setTimeout(() => controller.abort(), timeout) : undefined;

  try {
    const response = await fetch(uploadUrl, {
      method: 'POST',
      body: formData,
      signal: controller.signal,
    });
    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      throw new Errors.APIError(
        response.status,
        { error: errorText },
        `Upload failed with status ${response.status}`,
        response.headers,
      );
    }
  } catch (error) {
    if (error instanceof Errors.APIError) {
      throw error;
    }
    const err = castToError(error);
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Errors.APIConnectionTimeoutError();
    }
    throw new Errors.APIConnectionError({ cause: err });
  } finally {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
  }
}

export class Uploads extends APIResource {
  /**
   * Uploads a temporary media file that can be used in other API generation
   * requests.
   *
   * The uploaded files will be automatically expired and deleted after a
   * period of time.
   */
  async createEphemeral(
    params: UploadsCreateEphemeralParams,
    options?: RequestOptions,
  ): Promise<UploadCreateEphemeralResponse> {
    const { file, fileMetadata } = params;
    const fileObj = await toFile(file);

    if (!fileObj.name || fileObj.name === 'unknown_file') {
      throw new Error(
        'Cannot infer filename from file. Please provide a File with a name property, ' +
          'or use the toFile() utility with a name parameter to convert your data to a File.',
      );
    }

    const placeholder = await this._client.post<RunwayUploadStartedResponse>('/v1/uploads', {
      body: { filename: fileObj.name, type: 'ephemeral' as const },
      ...options,
    });

    const timeout = options?.timeout ?? this._client.timeout;
    const maxRetries = options?.maxRetries ?? this._client.maxRetries;
    // Access private fetch - using type assertion as it's needed for direct upload
    const fetch = (this._client as unknown as { fetch: Fetch }).fetch;
    await uploadFileToStorageWithRetries(
      placeholder.uploadUrl,
      placeholder.fields,
      fileObj,
      fileMetadata,
      timeout,
      fetch,
      maxRetries,
    );

    return { uri: placeholder.runwayUri };
  }
}

export interface UploadCreateEphemeralResponse {
  /**
   * The Runway upload URI to use in other API generation requests.
   */
  uri: string;
}

export interface UploadsCreateEphemeralParams {
  /**
   * The file to upload. Must be a supported media type (image, video, or audio).
   */
  file: Uploadable;

  /**
   * Optional metadata for the file, serialized as a field in multipart/form-data.
   */
  fileMetadata?: string;
}

export declare namespace Uploads {
  export {
    type UploadCreateEphemeralResponse as UploadCreateEphemeralResponse,
    type UploadsCreateEphemeralParams as UploadsCreateEphemeralParams,
  };
}
