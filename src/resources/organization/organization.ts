// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as WebappAPI from './webapp/webapp';
import {
  Webapp,
  WebappListMembersParams,
  WebappListMembersResponse,
  WebappListMembersResponsesCursorPage,
  WebappListUsageParams,
  WebappListUsageResponse,
  WebappListUsageResponsesCursorPage,
} from './webapp/webapp';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

export class Organization extends APIResource {
  webapp: WebappAPI.Webapp = new WebappAPI.Webapp(this._client);

  /**
   * Get usage tier and credit balance information about the organization associated
   * with the API key used to make the request.
   */
  retrieve(options?: RequestOptions): APIPromise<OrganizationRetrieveResponse> {
    return this._client.get('/v1/organization', options);
  }

  /**
   * Fetch credit usage data broken down by model and day for the organization
   * associated with the API key used to make the request. Up to 90 days of data can
   * be queried at a time. Usage updates hourly; recent activity may not appear yet.
   */
  retrieveUsage(
    body: OrganizationRetrieveUsageParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<OrganizationRetrieveUsageResponse> {
    return this._client.post('/v1/organization/usage', { body, ...options });
  }
}

export interface OrganizationRetrieveResponse {
  /**
   * The number of credits remaining in the organization account.
   */
  creditBalance: number;

  /**
   * Limits associated with the organization's tier.
   */
  tier: OrganizationRetrieveResponse.Tier;

  /**
   * Usage data for the organization.
   */
  usage: OrganizationRetrieveResponse.Usage;
}

export namespace OrganizationRetrieveResponse {
  /**
   * Limits associated with the organization's tier.
   */
  export interface Tier {
    /**
     * The maximum number of credits that can be purchased in a month.
     */
    maxMonthlyCreditSpend: number;

    /**
     * An object containing model-specific limits. Each key represents a model.
     */
    models: { [key: string]: Tier.Models };
  }

  export namespace Tier {
    /**
     * Limits associated with the model.
     */
    export interface Models {
      /**
       * The maximum number of generations that can be run concurrently for this model.
       * null means no limit.
       */
      maxConcurrentGenerations: number | null;

      /**
       * The maximum number of generations that can be created each day for this model.
       * null means no limit.
       */
      maxDailyGenerations: number | null;
    }
  }

  /**
   * Usage data for the organization.
   */
  export interface Usage {
    models: { [key: string]: Usage.Models };
  }

  export namespace Usage {
    /**
     * Usage data for the model.
     */
    export interface Models {
      /**
       * The number of generations that have been run for this model in the past day.
       */
      dailyGenerations: number;
    }
  }
}

export interface OrganizationRetrieveUsageResponse {
  /**
   * The list of models with usage during the queried time range.
   */
  models: Array<
    | 'trellis_2'
    | 'hunyuan_3d_3_1_pro'
    | 'tripo3d_h3_1'
    | 'gen4.5'
    | 'gen3a_turbo'
    | 'gen4_turbo'
    | 'ideogram_vector'
    | 'recraft_v4_1_vector'
    | 'gen4_image'
    | 'gen4_image_turbo'
    | 'gpt_image_2'
    | 'gpt_image_2_5_flare'
    | 'gpt_image_2_5_sunburst'
    | 'gpt_image_2_6_flare'
    | 'gpt_image_2_6_sunburst'
    | 'act_two'
    | 'gen4_aleph'
    | 'veo3'
    | 'veo3.1'
    | 'veo3.1_fast'
    | 'gemini_2.5_flash'
    | 'gemini_image3_pro'
    | 'gemini_image3.1_flash'
    | 'gemini_image3.1_flash_lite'
    | 'nano_banana_2.1'
    | 'recraft_v4_1_flash'
    | 'seedream5_pro_layers'
    | 'seedream5_pro'
    | 'seedream5_flash'
    | 'seedream5.5'
    | 'seedream5.5_layers'
    | 'seedream5_lite'
    | 'gemini_omni_flash'
    | 'gemini_omni_flash_1.2'
    | 'gemini_omni_flash_1.1'
    | 'eleven_multilingual_v2'
    | 'seed_audio'
    | 'seed_audio_1_5'
    | 'eleven_v3'
    | 'eleven_v4'
    | 'eleven_v4_turbo'
    | 'gemini_3.8_flash_tts'
    | 'gemini_3.8_flash_lite_tts'
    | 'eleven_text_to_sound_v2'
    | 'mirelo_sfx_2_0'
    | 'eleven_music_v2_5'
    | 'eleven_voice_isolation'
    | 'eleven_voice_dubbing'
    | 'eleven_multilingual_sts_v2'
    | 'gwm1_avatars'
    | 'gwm1_avatar_async_audio_to_video'
    | 'gwm1_avatar_async_text_to_video'
    | 'voice_processing'
    | 'seedance2'
    | 'seedance2_5'
    | 'seedance2_5_flash'
    | 'seedance2_fast'
    | 'seedance2_mini'
    | 'hailuo3'
    | 'hailuo3_highspeed'
    | 'hailuo3_lite'
    | 'h3_max'
    | 'wan3'
    | 'wan3_prime'
    | 'happywan'
    | 'happywan_prime'
    | 'grok_imagine_1_5'
    | 'grok_imagine_1_5_lite'
    | 'grok_imagine_image_2'
    | 'muse_image'
    | 'minimax_h3_image'
    | 'bria_fibo_1_5'
    | 'bria_fibo_edit_1_5'
    | 'ideogram_4_0'
    | 'ideogram_4_5'
    | 'ideogram_4_6'
    | 'magnific_precision_upscaler_v2'
    | 'magnific_video_upscaler_creative'
    | 'ruby'
    | 'enhance_frame_rate'
    | 'kling2.5_turbo_pro'
    | 'kling_4_flash'
    | 'kling_4'
    | 'kling3.0_pro'
    | 'kling3.0_4k'
    | 'kling3.0_standard'
    | 'klingO3_pro'
    | 'klingO3_standard'
    | 'klingO3_4k'
    | 'happyhorse_1_0'
    | 'aleph2'
    | 'product_swap'
    | 'product_ad'
    | 'multi_shot_video'
    | 'product_ugc'
    | 'marketing_stock_image'
    | 'product_campaign_image'
    | 'ad_localization'
  >;

  results: Array<OrganizationRetrieveUsageResponse.Result>;

  /**
   * Reserved for future use.
   */
  apiKeys?: Array<string>;

  /**
   * Reserved for future use.
   */
  resultsByApiKey?: Array<OrganizationRetrieveUsageResponse.ResultsByAPIKey>;

  /**
   * Credit usage broken down by tag, present when `groupBy` is set. With
   * `groupBy: "tag"`, a generation with several tags counts toward each of them, so
   * the buckets can add up to more than the total. With `groupBy: "tag:<key>"`, each
   * generation counts once, under its `<key>:<value>` tag.
   */
  resultsByTag?: Array<OrganizationRetrieveUsageResponse.ResultsByTag>;

  /**
   * The tags on usage in the queried time range, sorted alphabetically, present when
   * `tags` or `groupBy` is set. Lists at most the 1,000 tags with the most credits.
   */
  tags?: Array<string>;
}

export namespace OrganizationRetrieveUsageResponse {
  export interface Result {
    /**
     * The date of the usage data in ISO-8601 format (YYYY-MM-DD). All dates are in
     * UTC.
     */
    date: string;

    /**
     * The credits used per model for the given date.
     */
    usedCredits: Array<Result.UsedCredit>;
  }

  export namespace Result {
    export interface UsedCredit {
      /**
       * The net number of credits spent on the model. May be negative if refunds
       * exceeded charges on this day.
       */
      amount: number;

      /**
       * The model that credits were spent on.
       */
      model:
        | 'trellis_2'
        | 'hunyuan_3d_3_1_pro'
        | 'tripo3d_h3_1'
        | 'gen4.5'
        | 'gen3a_turbo'
        | 'gen4_turbo'
        | 'ideogram_vector'
        | 'recraft_v4_1_vector'
        | 'gen4_image'
        | 'gen4_image_turbo'
        | 'gpt_image_2'
        | 'gpt_image_2_5_flare'
        | 'gpt_image_2_5_sunburst'
        | 'gpt_image_2_6_flare'
        | 'gpt_image_2_6_sunburst'
        | 'act_two'
        | 'gen4_aleph'
        | 'veo3'
        | 'veo3.1'
        | 'veo3.1_fast'
        | 'gemini_2.5_flash'
        | 'gemini_image3_pro'
        | 'gemini_image3.1_flash'
        | 'gemini_image3.1_flash_lite'
        | 'nano_banana_2.1'
        | 'recraft_v4_1_flash'
        | 'seedream5_pro_layers'
        | 'seedream5_pro'
        | 'seedream5_flash'
        | 'seedream5.5'
        | 'seedream5.5_layers'
        | 'seedream5_lite'
        | 'gemini_omni_flash'
        | 'gemini_omni_flash_1.2'
        | 'gemini_omni_flash_1.1'
        | 'eleven_multilingual_v2'
        | 'seed_audio'
        | 'seed_audio_1_5'
        | 'eleven_v3'
        | 'eleven_v4'
        | 'eleven_v4_turbo'
        | 'gemini_3.8_flash_tts'
        | 'gemini_3.8_flash_lite_tts'
        | 'eleven_text_to_sound_v2'
        | 'mirelo_sfx_2_0'
        | 'eleven_music_v2_5'
        | 'eleven_voice_isolation'
        | 'eleven_voice_dubbing'
        | 'eleven_multilingual_sts_v2'
        | 'gwm1_avatars'
        | 'gwm1_avatar_async_audio_to_video'
        | 'gwm1_avatar_async_text_to_video'
        | 'voice_processing'
        | 'seedance2'
        | 'seedance2_5'
        | 'seedance2_5_flash'
        | 'seedance2_fast'
        | 'seedance2_mini'
        | 'hailuo3'
        | 'hailuo3_highspeed'
        | 'hailuo3_lite'
        | 'h3_max'
        | 'wan3'
        | 'wan3_prime'
        | 'happywan'
        | 'happywan_prime'
        | 'grok_imagine_1_5'
        | 'grok_imagine_1_5_lite'
        | 'grok_imagine_image_2'
        | 'muse_image'
        | 'minimax_h3_image'
        | 'bria_fibo_1_5'
        | 'bria_fibo_edit_1_5'
        | 'ideogram_4_0'
        | 'ideogram_4_5'
        | 'ideogram_4_6'
        | 'magnific_precision_upscaler_v2'
        | 'magnific_video_upscaler_creative'
        | 'ruby'
        | 'enhance_frame_rate'
        | 'kling2.5_turbo_pro'
        | 'kling_4_flash'
        | 'kling_4'
        | 'kling3.0_pro'
        | 'kling3.0_4k'
        | 'kling3.0_standard'
        | 'klingO3_pro'
        | 'klingO3_standard'
        | 'klingO3_4k'
        | 'happyhorse_1_0'
        | 'aleph2'
        | 'product_swap'
        | 'product_ad'
        | 'multi_shot_video'
        | 'product_ugc'
        | 'marketing_stock_image'
        | 'product_campaign_image'
        | 'ad_localization';
    }
  }

  export interface ResultsByAPIKey {
    date: string;

    usedCredits: Array<ResultsByAPIKey.UsedCredit>;
  }

  export namespace ResultsByAPIKey {
    export interface UsedCredit {
      amount: number;

      apiKeyId: string;
    }
  }

  export interface ResultsByTag {
    /**
     * The date of the usage data in ISO-8601 format (YYYY-MM-DD). All dates are in
     * UTC.
     */
    date: string;

    /**
     * The credits used per tag for the date.
     */
    usedCredits: Array<ResultsByTag.UsedCredit>;
  }

  export namespace ResultsByTag {
    export interface UsedCredit {
      /**
       * The net number of credits spent under the tag. May be negative if refunds
       * exceeded charges on this day.
       */
      amount: number;

      /**
       * The tag that credits were spent under, or null for usage without a matching tag.
       */
      tag: string | null;
    }
  }
}

export interface OrganizationRetrieveUsageParams {
  /**
   * The end date of the usage data in ISO-8601 format (YYYY-MM-DD), not inclusive.
   * If unspecified, it will default to thirty days after the start date. Must be
   * less than or equal to 90 days after the start date. All dates are in UTC.
   */
  beforeDate?: string;

  /**
   * Also break usage down by tag in `resultsByTag`. `"tag"` gives one bucket per
   * tag; a generation with several tags counts toward each of them. `"tag:<key>"`
   * (for example `"tag:team"`) gives one bucket per value of that key, so each
   * generation counts once. Generations without a matching tag fall under a `null`
   * tag.
   */
  groupBy?: string;

  /**
   * The start date of the usage data in ISO-8601 format (YYYY-MM-DD). If
   * unspecified, it will default to 30 days before the current date. All dates are
   * in UTC.
   */
  startDate?: string;

  /**
   * Only count generations that were created with every one of these tags in the
   * `X-Runway-Tags` header. Tags are case-insensitive. Up to 10 tags.
   */
  tags?: Array<string>;
}

Organization.Webapp = Webapp;

export declare namespace Organization {
  export {
    type OrganizationRetrieveResponse as OrganizationRetrieveResponse,
    type OrganizationRetrieveUsageResponse as OrganizationRetrieveUsageResponse,
    type OrganizationRetrieveUsageParams as OrganizationRetrieveUsageParams,
  };

  export {
    Webapp as Webapp,
    type WebappListMembersResponse as WebappListMembersResponse,
    type WebappListUsageResponse as WebappListUsageResponse,
    type WebappListMembersResponsesCursorPage as WebappListMembersResponsesCursorPage,
    type WebappListUsageResponsesCursorPage as WebappListUsageResponsesCursorPage,
    type WebappListMembersParams as WebappListMembersParams,
    type WebappListUsageParams as WebappListUsageParams,
  };
}
