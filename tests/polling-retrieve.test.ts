import RunwayML, { AbortError, TaskFailedError } from '@runwayml/sdk';

describe('waitForTaskOutput on a retrieved task', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  test.each(['SUCCEEDED', 'FAILED', 'CANCELLED'])('uses the initial %s response', async (status) => {
    const task = {
      id: 'task-1',
      createdAt: '2026-01-01T00:00:00Z',
      status,
      ...(status === 'SUCCEEDED' && { output: ['https://example.com/out.mp4'] }),
      ...(status === 'FAILED' && { failure: 'Generation failed', failureCode: 'INTERNAL' }),
    };
    const fetch = jest
      .fn()
      .mockResolvedValueOnce(Response.json(task))
      .mockResolvedValueOnce(Response.json({ error: 'unavailable' }, { status: 503 }));
    const client = new RunwayML({ apiKey: 'test', baseURL: 'https://example.com', fetch, maxRetries: 0 });

    const waiting = client.tasks.retrieve(task.id).waitForTaskOutput();
    if (status === 'SUCCEEDED') {
      await expect(waiting).resolves.toEqual(task);
    } else {
      await expect(waiting).rejects.toBeInstanceOf(TaskFailedError);
      await expect(waiting).rejects.toMatchObject({ taskDetails: task });
    }
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  test('waits for the polling interval after a non-terminal retrieval', async () => {
    const task = { id: 'task-1', createdAt: '2026-01-01T00:00:00Z' };
    const fetch = jest
      .fn()
      .mockResolvedValueOnce(Response.json({ ...task, status: 'PENDING' }))
      .mockResolvedValueOnce(Response.json({ ...task, status: 'SUCCEEDED', output: [] }));
    const client = new RunwayML({ apiKey: 'test', baseURL: 'https://example.com', fetch, maxRetries: 0 });
    const waiting = client.tasks.retrieve(task.id).waitForTaskOutput();

    await jest.advanceTimersByTimeAsync(1000);
    expect(fetch).toHaveBeenCalledTimes(1);
    await jest.advanceTimersByTimeAsync(7000);
    await expect(waiting).resolves.toMatchObject({ status: 'SUCCEEDED' });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  test('an already aborted wait does not poll again', async () => {
    const fetch = jest.fn().mockResolvedValueOnce(Response.json({ id: 'task-1', status: 'PENDING' }));
    const client = new RunwayML({ apiKey: 'test', baseURL: 'https://example.com', fetch, maxRetries: 0 });
    const controller = new AbortController();
    controller.abort();

    await expect(
      client.tasks.retrieve('task-1').waitForTaskOutput({ abortSignal: controller.signal }),
    ).rejects.toBeInstanceOf(AbortError);
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});
