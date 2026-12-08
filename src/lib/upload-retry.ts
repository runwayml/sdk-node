import * as Errors from '../core/error';
import { sleep } from '../internal/utils/sleep';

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
 * Runs a storage upload, retrying on connection errors, timeouts, and
 * retryable status codes, up to `maxRetries` times.
 *
 * Used by `uploads.createEphemeral()`, whose upload to the pre-signed storage
 * URL doesn't go through the client's own retry logic. The pre-signed POST can
 * be re-sent until its policy expires, so retries reuse the same URL and fields.
 *
 * This lives in `src/lib/` so that SDK regeneration never overwrites it.
 */
export async function retryStorageUpload(upload: () => Promise<void>, maxRetries: number): Promise<void> {
  for (let retryCount = 0; ; retryCount++) {
    try {
      await upload();
      return;
    } catch (error) {
      if (retryCount >= maxRetries || !isRetryableUploadError(error)) {
        throw error;
      }
      await sleep(retryDelayMillis(retryCount));
    }
  }
}
