// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import RunwayML from '@runwayml/sdk';
import { File } from 'node:buffer';

const defaultFetch = fetch;

describe('resource uploads', () => {
  describe('createEphemeral: error cases for unnamed files', () => {
    const client = new RunwayML({
      apiKey: 'My API Key',
      baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
    });

    const errorMessage =
      'Cannot infer filename from file. Please provide a File with a name property, ' +
      'or use the toFile() utility with a name parameter to convert your data to a File.';

    it.each([
      ['Uint8Array', new Uint8Array([1, 2, 3, 4, 5])],
      ['ArrayBuffer', new ArrayBuffer(8)],
      ['Buffer', Buffer.from('test content')],
      ['File with "unknown_file" name', new File(['test content'], 'unknown_file')],
      ['File with empty name', new File(['test content'], '')],
    ])('throws a helpful error when %s is passed without a name', async (_, file) => {
      await expect(client.uploads.createEphemeral({ file: file as any })).rejects.toThrow(errorMessage);
    });
  });

  describe('createEphemeral: successful cases with named files', () => {
    const createMockFetch = (runwayUri: string, onStorageUpload?: (init?: RequestInit) => void) => {
      let callCount = 0;
      return async (url: string | URL | Request, init?: RequestInit): Promise<Response> => {
        const urlStr =
          typeof url === 'string' ? url
          : url instanceof URL ? url.toString()
          : url instanceof Request ? url.url
          : String(url);

        if (urlStr.includes('/v1/uploads')) {
          callCount++;
          return new Response(
            JSON.stringify({
              runwayUri,
              uploadUrl: 'https://storage.example.com/upload',
              fields: { key: 'value' },
            }),
            { headers: { 'Content-Type': 'application/json' }, status: 200 },
          );
        }

        if (urlStr.includes('storage.example.com')) {
          callCount++;
          onStorageUpload?.(init);
          return new Response('', { status: 200 });
        }

        return defaultFetch(url, init);
      };
    };

    it('accepts a File with a valid name', async () => {
      const mockFetch = createMockFetch('runway://test-uri-123');
      const client = new RunwayML({
        apiKey: 'My API Key',
        baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
        fetch: mockFetch,
      });

      const response = await client.uploads.createEphemeral({
        file: new File(['test content'], 'test-image.jpg'),
      });

      expect(response.uri).toBe('runway://test-uri-123');
    });

    it('accepts a File with name and optional fileMetadata', async () => {
      const mockFetch = createMockFetch('runway://test-uri-456', (init) => {
        if (init?.body instanceof FormData) {
          expect(init.body.get('metadata')).toBe(JSON.stringify({ duration: 10 }));
        }
      });
      const client = new RunwayML({
        apiKey: 'My API Key',
        baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
        fetch: mockFetch,
      });

      const response = await client.uploads.createEphemeral({
        file: new File(['test content'], 'test-video.mp4'),
        fileMetadata: JSON.stringify({ duration: 10 }),
      });

      expect(response.uri).toBe('runway://test-uri-456');
    });
  });

  describe('createEphemeral: retries the storage upload', () => {
    type StorageResult = Response | Error;

    // Serves /v1/uploads normally and answers each storage upload attempt with
    // the next entry of `storageResults` (an Error is thrown, like a dropped
    // connection). Counts placeholder and storage requests separately.
    const createFlakyClient = (storageResults: StorageResult[], maxRetries?: number) => {
      const counts = { placeholder: 0, storage: 0 };
      const mockFetch = async (url: string | URL | Request): Promise<Response> => {
        const urlStr =
          typeof url === 'string' ? url
          : url instanceof URL ? url.toString()
          : url.url;
        if (urlStr.includes('/v1/uploads')) {
          counts.placeholder++;
          return new Response(
            JSON.stringify({
              runwayUri: 'runway://retry-uri',
              uploadUrl: 'https://storage.example.com/upload',
              fields: { key: 'value' },
            }),
            { headers: { 'Content-Type': 'application/json' }, status: 200 },
          );
        }
        const result = storageResults[Math.min(counts.storage, storageResults.length - 1)]!;
        counts.storage++;
        if (result instanceof Error) throw result;
        return result.clone();
      };
      const client = new RunwayML({
        apiKey: 'My API Key',
        baseURL: 'http://127.0.0.1:4010',
        fetch: mockFetch,
        ...(maxRetries !== undefined ? { maxRetries } : {}),
      });
      return { client, counts };
    };

    const file = () => new File(['test content'], 'test-image.jpg');

    it('retries after a dropped connection and succeeds', async () => {
      const { client, counts } = createFlakyClient([
        new TypeError('fetch failed'),
        new Response(null, { status: 204 }),
      ]);

      const response = await client.uploads.createEphemeral({ file: file() });

      expect(response.uri).toBe('runway://retry-uri');
      expect(counts.storage).toBe(2);
      // Retries reuse the pre-signed URL instead of requesting a new one.
      expect(counts.placeholder).toBe(1);
    });

    it('retries a 503 from storage and succeeds', async () => {
      const { client, counts } = createFlakyClient([
        new Response('Slow Down', { status: 503 }),
        new Response(null, { status: 204 }),
      ]);

      await expect(client.uploads.createEphemeral({ file: file() })).resolves.toEqual({
        uri: 'runway://retry-uri',
      });
      expect(counts.storage).toBe(2);
    });

    it('does not retry a non-retryable status such as 403', async () => {
      const { client, counts } = createFlakyClient([new Response('AccessDenied', { status: 403 })]);

      await expect(client.uploads.createEphemeral({ file: file() })).rejects.toMatchObject({ status: 403 });
      expect(counts.storage).toBe(1);
    });

    it('respects maxRetries: 0', async () => {
      const { client, counts } = createFlakyClient([new TypeError('fetch failed')], 0);

      await expect(client.uploads.createEphemeral({ file: file() })).rejects.toBeInstanceOf(
        RunwayML.APIConnectionError,
      );
      expect(counts.storage).toBe(1);
    });

    it('gives up after maxRetries and throws the connection error', async () => {
      const { client, counts } = createFlakyClient([new TypeError('fetch failed')], 2);

      await expect(client.uploads.createEphemeral({ file: file() })).rejects.toBeInstanceOf(
        RunwayML.APIConnectionError,
      );
      expect(counts.storage).toBe(3);
    });
  });
});
