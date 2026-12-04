import RunwayML from '@runwayml/sdk';

const task = {
  id: 'task-1',
  createdAt: '2026-01-01T00:00:00Z',
  status: 'SUCCEEDED',
  output: ['https://example.com/output.glb'],
};

function mockClient(created: unknown) {
  const fetch = jest
    .fn()
    .mockResolvedValueOnce(Response.json(created))
    .mockResolvedValueOnce(Response.json(task));
  const client = new RunwayML({ apiKey: 'test', baseURL: 'https://example.com', fetch });
  return { client, fetch };
}

describe('mesh task waiting', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  test.each(['text_to_mesh', 'image_to_mesh'] as const)(
    '%s keeps the estimated cost and waits for the created task',
    async (endpoint) => {
      const { client, fetch } = mockClient({ id: task.id, estimatedCost: { credits: 20 } });
      const body =
        endpoint === 'text_to_mesh' ?
          { model: 'tripo3d_h3_1' as const, promptText: 'A wooden chair', texture: true }
        : { model: 'trellis_2' as const, imageUri: 'https://example.com/chair.png' };
      const creation =
        body.model === 'tripo3d_h3_1' ? client.textToMesh.create(body) : client.imageToMesh.create(body);

      expect((await creation).estimatedCost.credits).toBe(20);
      const waiting = creation.waitForTaskOutput();
      await jest.runOnlyPendingTimersAsync();
      await expect(waiting).resolves.toEqual(task);
      expect(fetch).toHaveBeenCalledTimes(2);
      expect(fetch.mock.calls[0]![0].toString()).toBe(`https://example.com/v1/${endpoint}`);
      expect(JSON.parse(fetch.mock.calls[0]![1].body)).toEqual(body);
      expect(fetch.mock.calls[1]![0].toString()).toBe('https://example.com/v1/tasks/task-1');
    },
  );

  test('generate.mesh keeps routing metadata and waits for the created task', async () => {
    const routing = {
      configId: 'mesh-default',
      estimatedCost: { credits: 20 },
      model: 'tripo3d_h3_1',
      provider: 'tripo',
      resolvedInput: { outputFormat: 'glb' },
      resolvedSettings: { optimizeFor: 'quality', priceCeiling: null },
    };
    const { client, fetch } = mockClient({ id: task.id, routing });
    const body = { configId: 'mesh-default', input: { promptText: 'A wooden chair' } };
    const creation = client.generate.mesh.create(body);

    expect((await creation).routing).toEqual(routing);
    const waiting = creation.waitForTaskOutput();
    await jest.runOnlyPendingTimersAsync();
    await expect(waiting).resolves.toEqual(task);
    expect(fetch.mock.calls[0]![0].toString()).toBe('https://example.com/v1/generate/mesh');
    expect(JSON.parse(fetch.mock.calls[0]![1].body)).toEqual(body);
    expect(fetch.mock.calls[1]![0].toString()).toBe('https://example.com/v1/tasks/task-1');
  });
});
