import RunwayML, { TaskTimedOutError, WorkflowInvocationTimedOutError } from '@runwayml/sdk';

const runningTask = {
  id: 'task-1',
  createdAt: '2026-01-01T00:00:00Z',
  status: 'RUNNING',
  progress: 0.76,
  estimatedCost: { credits: 150 },
};

// Creates a task, then reports it as RUNNING on every poll.
function createRunningTask() {
  const fetch = jest.fn(async (url: string | URL | Request) =>
    url.toString().endsWith('/v1/tasks/task-1') ?
      Response.json(runningTask)
    : Response.json({ id: 'task-1', estimatedCost: { credits: 150 } }),
  );
  const client = new RunwayML({ apiKey: 'test', baseURL: 'https://example.com', fetch, maxRetries: 0 });
  const creation = client.videoToAudio.create({
    duration: 5,
    model: 'mirelo_sfx_2_0',
    videoUri: 'https://example.com/video.mp4',
  });
  return { creation, fetch };
}

describe('waitForTaskOutput timeout', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  test('waits 30 minutes by default', async () => {
    const { creation } = createRunningTask();
    let settled = false;
    const waiting = creation.waitForTaskOutput().finally(() => {
      settled = true;
    });
    const result = expect(waiting).rejects.toBeInstanceOf(TaskTimedOutError);

    // The old 10-minute default would have given up long before this.
    await jest.advanceTimersByTimeAsync(29 * 60 * 1000);
    expect(settled).toBe(false);

    await jest.advanceTimersByTimeAsync(2 * 60 * 1000);
    await result;
  });

  test('the error says the task is still running and how to retrieve it', async () => {
    const { creation } = createRunningTask();
    const waiting = creation.waitForTaskOutput({ timeout: 60 * 1000 });
    const result = expect(waiting).rejects.toThrow(TaskTimedOutError);
    await jest.advanceTimersByTimeAsync(2 * 60 * 1000);
    await result;

    const error: TaskTimedOutError = await waiting.catch((e) => e);
    expect(error.message).toBe(
      "Stopped waiting for task task-1 after 1 minute, but it is still RUNNING (76% done) and will keep going. Retrieve it later with client.tasks.retrieve('task-1') instead of creating a new one, or pass a longer `timeout` to waitForTaskOutput().",
    );
    expect(error.taskDetails).toEqual(runningTask);
  });
});

describe('timeout error messages', () => {
  test('TaskTimedOutError omits progress when there is none', () => {
    const error = new TaskTimedOutError(
      { id: 'task-2', createdAt: '2026-01-01T00:00:00Z', status: 'PENDING' } as any,
      30 * 60 * 1000,
    );
    expect(error.message).toContain(
      'Stopped waiting for task task-2 after 30 minutes, but it is still PENDING ',
    );
    expect(error.message).toContain("client.tasks.retrieve('task-2')");
  });

  test('TaskTimedOutError does not claim a task in an unexpected status is running', () => {
    const error = new TaskTimedOutError({ id: 'task-3', status: 'UNKNOWN' } as any);
    expect(error.message).toBe('Stopped waiting for task task-3: unexpected status UNKNOWN.');
  });

  test('WorkflowInvocationTimedOutError points to workflowInvocations.retrieve', () => {
    const error = new WorkflowInvocationTimedOutError(
      { id: 'inv-1', status: 'RUNNING', progress: 0.5 } as any,
      90 * 1000,
    );
    expect(error.message).toBe(
      "Stopped waiting for workflow invocation inv-1 after 1.5 minutes, but it is still RUNNING (50% done) and will keep going. Retrieve it later with client.workflowInvocations.retrieve('inv-1') instead of creating a new one, or pass a longer `timeout` to waitForTaskOutput().",
    );
  });
});
