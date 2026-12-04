import RunwayML, { BadRequestError } from '@runwayml/sdk';

describe('waitForTaskOutput when the create request fails', () => {
  let unhandled: unknown[];
  const onUnhandled = (reason: unknown) => unhandled.push(reason);

  beforeEach(() => {
    // Fake timers keep the initial poll wait pending; the create error must not need it to elapse.
    jest.useFakeTimers({ doNotFake: ['setImmediate'] });
    unhandled = [];
    process.on('unhandledRejection', onUnhandled);
  });
  afterEach(() => {
    process.off('unhandledRejection', onUnhandled);
    jest.useRealTimers();
  });

  test('rejects with the create error without waiting and leaves no unhandled rejection', async () => {
    const fetch = jest.fn().mockResolvedValue(Response.json({ error: 'bad model' }, { status: 400 }));
    const client = new RunwayML({ apiKey: 'test', baseURL: 'https://example.com', fetch, maxRetries: 0 });

    const waiting = client.textToMesh
      .create({ model: 'tripo3d_h3_1', promptText: 'A wooden chair' })
      .waitForTaskOutput();

    await expect(waiting).rejects.toBeInstanceOf(BadRequestError);
    // Give Node a full turn to report any unhandled rejection.
    await new Promise((resolve) => setImmediate(resolve));
    expect(unhandled).toEqual([]);
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});
