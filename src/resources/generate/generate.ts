// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as AudioAPI from './audio';
import { Audio, AudioCreateParams, AudioCreateResponse, ReferenceAudio, ReferenceVoice } from './audio';
import * as ImageAPI from './image';
import { Image, ImageCreateParams, ImageCreateResponse } from './image';
import * as MeshAPI from './mesh';
import { Mesh, MeshCreateParams, MeshCreateResponse } from './mesh';
import * as VideoAPI from './video';
import { Video, VideoCreateParams, VideoCreateResponse } from './video';

export class Generate extends APIResource {
  video: VideoAPI.Video = new VideoAPI.Video(this._client);
  image: ImageAPI.Image = new ImageAPI.Image(this._client);
  audio: AudioAPI.Audio = new AudioAPI.Audio(this._client);
  mesh: MeshAPI.Mesh = new MeshAPI.Mesh(this._client);
}

Generate.Video = Video;
Generate.Image = Image;
Generate.Audio = Audio;
Generate.Mesh = Mesh;

export declare namespace Generate {
  export {
    Video as Video,
    type VideoCreateResponse as VideoCreateResponse,
    type VideoCreateParams as VideoCreateParams,
  };

  export {
    Image as Image,
    type ImageCreateResponse as ImageCreateResponse,
    type ImageCreateParams as ImageCreateParams,
  };

  export {
    Audio as Audio,
    type ReferenceVoice as ReferenceVoice,
    type ReferenceAudio as ReferenceAudio,
    type AudioCreateResponse as AudioCreateResponse,
    type AudioCreateParams as AudioCreateParams,
  };

  export {
    Mesh as Mesh,
    type MeshCreateResponse as MeshCreateResponse,
    type MeshCreateParams as MeshCreateParams,
  };
}
