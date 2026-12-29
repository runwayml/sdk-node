import type { RunwayML } from '../client';
import { APIPromise } from '../core/api-promise';
import { TaskRetrieveResponse } from '../resources/tasks';
import { WorkflowInvocationRetrieveResponse } from '../resources/workflow-invocations';

const POLL_TIME = 6000; // 6 seconds
const POLL_JITTER = 3000; // 3 seconds
const DEFAULT_TIMEOUT = 30 * 60 * 1000; // 30 minutes: long video generations can exceed 10

const IN_PROGRESS_STATUSES = ['THROTTLED', 'PENDING', 'RUNNING'];

function formatDuration(ms: number): string {
  if (ms >= 60 * 1000) {
    const minutes = Math.round((ms / (60 * 1000)) * 10) / 10;
    return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`;
  }
  const seconds = Math.round((ms / 1000) * 10) / 10;
  return `${seconds} ${seconds === 1 ? 'second' : 'seconds'}`;
}

/**
 * Builds the timeout error message. When the task is still in progress, it says so
 * and how to retrieve it, so callers fetch the result instead of creating (and paying
 * for) a new task.
 */
function timedOutMessage(
  noun: 'task' | 'workflow invocation',
  details: { id: string; status: string; progress?: number },
  timeout: number | null | undefined,
  retrieveCall: string,
): string {
  const after = timeout != null ? ` after ${formatDuration(timeout)}` : '';
  if (!IN_PROGRESS_STATUSES.includes(details.status)) {
    return `Stopped waiting for ${noun} ${details.id}${after}: unexpected status ${details.status}.`;
  }
  const progress =
    typeof details.progress === 'number' ? ` (${Math.round(details.progress * 100)}% done)` : '';
  return (
    `Stopped waiting for ${noun} ${details.id}${after}, but it is still ${details.status}${progress} ` +
    `and will keep going. Retrieve it later with ${retrieveCall}('${details.id}') instead of creating a new one, ` +
    `or pass a longer \`timeout\` to waitForTaskOutput().`
  );
}

export class TaskFailedError extends Error {
  taskDetails: TaskRetrieveResponse;
  constructor(taskDetails: TaskRetrieveResponse.Failed | TaskRetrieveResponse.Cancelled) {
    super('failure' in taskDetails ? taskDetails.failure : 'Task cancelled');
    this.taskDetails = taskDetails;
    this.name = 'TaskFailedError';
  }
}

export class TaskTimedOutError extends Error {
  taskDetails: TaskRetrieveResponse;
  /**
   * @param timeout How long the caller waited, in milliseconds, for the message.
   */
  constructor(taskDetails: TaskRetrieveResponse, timeout?: number | null) {
    super(timedOutMessage('task', taskDetails, timeout, 'client.tasks.retrieve'));
    this.taskDetails = taskDetails;
    this.name = 'TaskTimedOutError';
  }
}

export interface WaitForTaskOutputOptions {
  /**
   * The maximum amount of time to wait for the task to complete in milliseconds. If not
   * specified, the default timeout is 30 minutes. Will raise a `TaskTimedOutError` if the
   * task does not complete within the timeout. The task keeps running after the timeout:
   * retrieve it with its ID rather than creating a new one. Setting this to `null` will wait
   * indefinitely (disabling the timeout). Disabling the timeout is not recommended.
   * as it may cause your server to experience issues if your Runway API organization
   * reaches its concurrency limit or if Runway experiences an outage.
   */
  timeout?: number | null;

  /**
   * Passing an `AbortSignal` allows you to stop waiting for the task to complete.
   * If you are using `waitForTaskOutput` in the handler for an incoming request,
   * `waitForTaskOutput` will not stop polling if the client connection is closed.
   * Passing an `AbortSignal` safely stops polling, preventing memory leaks and
   * ensuring you do not create too many requests to the Runway API.
   */
  abortSignal?: AbortSignal;
}

export class AbortError extends Error {
  code = 22;
  constructor() {
    super('Polling aborted');
    this.name = 'AbortError';
  }
}

export class WorkflowInvocationFailedError extends Error {
  invocationDetails: WorkflowInvocationRetrieveResponse;
  constructor(
    invocationDetails:
      | WorkflowInvocationRetrieveResponse.Failed
      | WorkflowInvocationRetrieveResponse.Cancelled,
  ) {
    super('failure' in invocationDetails ? invocationDetails.failure : 'Workflow invocation cancelled');
    this.invocationDetails = invocationDetails;
    this.name = 'WorkflowInvocationFailedError';
  }
}

export class WorkflowInvocationTimedOutError extends Error {
  invocationDetails: WorkflowInvocationRetrieveResponse;
  /**
   * @param timeout How long the caller waited, in milliseconds, for the message.
   */
  constructor(invocationDetails: WorkflowInvocationRetrieveResponse, timeout?: number | null) {
    super(
      timedOutMessage(
        'workflow invocation',
        invocationDetails,
        timeout,
        'client.workflowInvocations.retrieve',
      ),
    );
    this.invocationDetails = invocationDetails;
    this.name = 'WorkflowInvocationTimedOutError';
  }
}

export type APIPromiseWithAwaitableTask<T extends { id: string }> = APIPromise<T> & {
  /**
   * When called, this will wait until the task is complete.
   *
   * If the task fails or is cancelled, a `TaskFailedError` will be thrown.
   */
  waitForTaskOutput: (options?: WaitForTaskOutputOptions) => Promise<TaskRetrieveResponse.Succeeded>;
};

export function wrapAsWaitableResource<T extends { id: string }>(client: RunwayML) {
  return (
    responsePromise: APIPromise<T>,
    skipInitialWait: boolean = false,
  ): APIPromiseWithAwaitableTask<T> => {
    return Object.defineProperty(responsePromise, 'waitForTaskOutput', {
      value: async (options?: WaitForTaskOutputOptions) => {
        const wait = () =>
          new Promise<void>((resolve) =>
            setTimeout(resolve, POLL_TIME + Math.random() * POLL_JITTER - POLL_JITTER / 2),
          );

        // Observe the create request right away so an immediate failure rejects here
        // instead of surfacing as an unhandled rejection during the initial wait.
        const [output] = await Promise.all([responsePromise, skipInitialWait ? undefined : wait()]);

        const { timeout = DEFAULT_TIMEOUT } = options ?? {};
        const startTime = Date.now();
        // retrieve() already made the first status request. A create response only supplies the ID.
        let initial = skipInitialWait && 'status' in output;
        let taskDetails: TaskRetrieveResponse;
        do {
          if (options?.abortSignal?.aborted) {
            throw new AbortError();
          }
          taskDetails =
            initial ? (output as T & TaskRetrieveResponse) : await client.tasks.retrieve(output.id);
          initial = false;
          if (taskDetails.status === 'SUCCEEDED') {
            return taskDetails;
          }
          if (taskDetails.status === 'FAILED' || taskDetails.status === 'CANCELLED') {
            throw new TaskFailedError(taskDetails);
          }
          await wait();
          if (timeout != null && Date.now() - startTime > timeout && !options?.abortSignal?.aborted) {
            throw new TaskTimedOutError(taskDetails, timeout);
          }
        } while (['THROTTLED', 'PENDING', 'RUNNING'].includes(taskDetails.status));
        throw new TaskTimedOutError(taskDetails);
      },
      writable: false,
      enumerable: false,
      configurable: false,
    }) as APIPromise<T> & {
      waitForTaskOutput: () => Promise<TaskRetrieveResponse.Succeeded>;
    };
  };
}

export type APIPromiseWithAwaitableWorkflowInvocation<T extends { id: string }> = APIPromise<T> & {
  /**
   * When called, this will wait until the workflow invocation is complete.
   *
   * If the invocation fails or is cancelled, a `WorkflowInvocationFailedError` will be thrown.
   */
  waitForTaskOutput: (
    options?: WaitForTaskOutputOptions,
  ) => Promise<WorkflowInvocationRetrieveResponse.Succeeded>;
};

export function wrapAsWaitableWorkflowInvocation<T extends { id: string }>(client: RunwayML) {
  return (
    responsePromise: APIPromise<T>,
    skipInitialWait: boolean = false,
  ): APIPromiseWithAwaitableWorkflowInvocation<T> => {
    return Object.defineProperty(responsePromise, 'waitForTaskOutput', {
      value: async (options?: WaitForTaskOutputOptions) => {
        const wait = () =>
          new Promise<void>((resolve) =>
            setTimeout(resolve, POLL_TIME + Math.random() * POLL_JITTER - POLL_JITTER / 2),
          );

        // Observe the create request right away so an immediate failure rejects here
        // instead of surfacing as an unhandled rejection during the initial wait.
        const [output] = await Promise.all([responsePromise, skipInitialWait ? undefined : wait()]);

        const { timeout = DEFAULT_TIMEOUT } = options ?? {};
        const startTime = Date.now();
        // retrieve() already made the first status request. A create response only supplies the ID.
        let initial = skipInitialWait && 'status' in output;
        let details: WorkflowInvocationRetrieveResponse;
        do {
          if (options?.abortSignal?.aborted) {
            throw new AbortError();
          }
          details =
            initial ?
              (output as T & WorkflowInvocationRetrieveResponse)
            : await client.workflowInvocations.retrieve(output.id);
          initial = false;
          if (details.status === 'SUCCEEDED') {
            return details;
          }
          if (details.status === 'FAILED' || details.status === 'CANCELLED') {
            throw new WorkflowInvocationFailedError(details);
          }
          await wait();
          if (timeout != null && Date.now() - startTime > timeout && !options?.abortSignal?.aborted) {
            throw new WorkflowInvocationTimedOutError(details, timeout);
          }
        } while (['THROTTLED', 'PENDING', 'RUNNING'].includes(details.status));
        throw new WorkflowInvocationTimedOutError(details);
      },
      writable: false,
      enumerable: false,
      configurable: false,
    }) as APIPromise<T> & {
      waitForTaskOutput: () => Promise<WorkflowInvocationRetrieveResponse.Succeeded>;
    };
  };
}
