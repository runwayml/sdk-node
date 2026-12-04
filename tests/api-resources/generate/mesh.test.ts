// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import RunwayML from '@runwayml/sdk';

const client = new RunwayML({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource mesh', () => {
  test('create: only required params', async () => {
    const responsePromise = client.generate.mesh.create({
      configId: 'n6_',
      input: { promptText: 'x' },
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('create: required and optional params', async () => {
    const response = await client.generate.mesh.create({
      configId: 'n6_',
      input: {
        promptText: 'x',
        autoSize: true,
        faceLimit: 1000,
        geometryQuality: 'standard',
        imageSeed: -2147483648,
        modelSeed: -2147483648,
        orientation: 'default',
        pbr: true,
        referenceImages: {},
        texture: true,
        textureAlignment: 'original_image',
        textureQuality: 'standard',
        textureSeed: -2147483648,
      },
    });
  });
});
