# Changelog

## [4.32.0](https://github.com/runwayml/sdk-node/compare/v4.31.1...v4.32.0) (2026-12-08)


### Features

* add `data.metadata.Ad sync batch ID`, `data.metadata.Reactivated`, and `action` values `AppStudioConnectorRunOpened` to `organization.webapp.auditLogs.list()` responses ([6d76b60](https://github.com/runwayml/sdk-node/commit/6d76b6057a48e1e112fcd1a6f266258a7c1d2906))
* add `endpoint`, `includePrice`, `includeSchema`, and `model` to `modelCatalog.list()` ([6d76b60](https://github.com/runwayml/sdk-node/commit/6d76b6057a48e1e112fcd1a6f266258a7c1d2906))
* add `metadata.Ad sync batch ID`, `metadata.Reactivated`, and `action` values `AppStudioConnectorRunOpened` to `organization.webapp.auditLogs.retrieve()` responses ([6d76b60](https://github.com/runwayml/sdk-node/commit/6d76b6057a48e1e112fcd1a6f266258a7c1d2906))
* add `models.entries.inputSchema`, `models.entries.price`, `ungroupedEntries.inputSchema`, and `ungroupedEntries.price` to `modelCatalog.list()` responses ([6d76b60](https://github.com/runwayml/sdk-node/commit/6d76b6057a48e1e112fcd1a6f266258a7c1d2906))
* add HappyWan (`happywan`) model to image-to-video, text-to-video, and video-to-video ([6d76b60](https://github.com/runwayml/sdk-node/commit/6d76b6057a48e1e112fcd1a6f266258a7c1d2906))
* add HappyWan and HappyWan Prime models ([6d76b60](https://github.com/runwayml/sdk-node/commit/6d76b6057a48e1e112fcd1a6f266258a7c1d2906))
* add HappyWan Prime (`happywan_prime`) model to image-to-video, text-to-video, and video-to-video ([6d76b60](https://github.com/runwayml/sdk-node/commit/6d76b6057a48e1e112fcd1a6f266258a7c1d2906))
* add models `happywan`, `happywan_prime`, and `seed_audio_1_5` to `organization.retrieve()` and `organization.retrieveUsage()` responses ([6d76b60](https://github.com/runwayml/sdk-node/commit/6d76b6057a48e1e112fcd1a6f266258a7c1d2906))


### Bug Fixes

* **client:** wait 30 minutes by default in waitForTaskOutput() and say the task is still running on timeout ([acf2b15](https://github.com/runwayml/sdk-node/commit/acf2b15e13d134bc96fa858e6d7fd58ee2f942ee))
* **client:** wait 30 minutes by default in waitForTaskOutput() and say the task is still running on timeout ([3e609a5](https://github.com/runwayml/sdk-node/commit/3e609a53572f60499694981f076522eab03ad157))
* remove `ads` from `tasks.retrieve()` responses ([6d76b60](https://github.com/runwayml/sdk-node/commit/6d76b6057a48e1e112fcd1a6f266258a7c1d2906))
* **uploads:** retry the storage upload in createEphemeral ([f46057f](https://github.com/runwayml/sdk-node/commit/f46057fb8397636ede156392b20a2784c3ad4346))


### Chores

* regenerate SDKs ([0ba3953](https://github.com/runwayml/sdk-node/commit/0ba3953c966b152aa790dd9c9cfe8c22e49cc118))


### Refactors

* **uploads:** move storage upload retry logic into src/lib ([7283a40](https://github.com/runwayml/sdk-node/commit/7283a407d9ca40e80c655fc383b3eeff6fbae4de))

## [4.31.1](https://github.com/runwayml/sdk-node/compare/v4.31.0...v4.31.1) (2026-12-04)


### Bug Fixes

* **client:** surface create errors from waitForTaskOutput immediately ([0304286](https://github.com/runwayml/sdk-node/commit/0304286428017983a12837736f8ff5e2dd0cd7ae))

## [4.31.0](https://github.com/runwayml/sdk-node/compare/v4.30.0...v4.31.0) (2026-12-04)


### Features

* add `generate.mesh.create()` ([a0e924c](https://github.com/runwayml/sdk-node/commit/a0e924c8d675d6f149b82bc20fffc68546ffe524))
* add `imageToMesh.create()` ([a0e924c](https://github.com/runwayml/sdk-node/commit/a0e924c8d675d6f149b82bc20fffc68546ffe524))
* add `modelCatalog.list()` ([a0e924c](https://github.com/runwayml/sdk-node/commit/a0e924c8d675d6f149b82bc20fffc68546ffe524))
* add `textToMesh.create()` ([a0e924c](https://github.com/runwayml/sdk-node/commit/a0e924c8d675d6f149b82bc20fffc68546ffe524))
* add 3D mesh generation and the model catalog ([a0e924c](https://github.com/runwayml/sdk-node/commit/a0e924c8d675d6f149b82bc20fffc68546ffe524))

## [4.30.0](https://github.com/runwayml/sdk-node/compare/v4.29.0...v4.30.0) (2026-12-03)


### Features

* add Eleven v4 Turbo text-to-speech and Ideogram 4.6 text-to-image models
* add Kling 4 HDR output and 4K ratios on image-to-video, text-to-video, and video-to-video, plus `hdr` on `generate.video`
* add 4K ratios for Seedream 5.5 text-to-image
* add `organization.webapp.listMembers()` to list workspace members

### Improvements

* include ad outputs (`ads`) on succeeded tasks
* add audit-log actions and fields for credit grants, spend-cap changes, and ad creative edits
* add new 3D, Eleven v4 Turbo, and Ideogram 4.6 models to organization usage, and remove `eleven_scribe_v2`

## [4.29.0](https://github.com/runwayml/sdk-node/compare/v4.28.0...v4.29.0) (2026-11-20)

### Features

- Add the MiniMax H3 Image, Seedream 5.5, and Seedream 5.5 Layers text-to-image models.
- Add Seedance 2.5 Flash to text-to-video, image-to-video, and video-to-video.
- Filter and break down organization usage by request tags: `tags` and `groupBy` (`"tag"` or `"tag:<key>"`) on usage requests, with per-tag results in the response. Tag generation requests by setting the `X-Runway-Tags` header in the client's default headers or a request's headers.
- Make `limit` optional on paginated list methods.
- Add new audit log actions and metadata fields.

## [4.28.0](https://github.com/runwayml/sdk-node/compare/v4.27.0...v4.28.0) (2026-11-16)

### Features

- Add Kling 4 video-edit controls for output duration, first/middle/last frame guidance (including middle-only and end-only edits), additional reference videos, and output framing.
- Add Gemini 3.8 Flash and Flash Lite text-to-speech models, including voice selection and dialogue turns.
- Expand typed organization usage responses with task status and output details, and add audit metadata fields.

## [4.27.0](https://github.com/runwayml/sdk-node/compare/v4.26.0...v4.27.0) (2026-11-12)


### Features

* Accept custom voice IDs for text-to-speech with Eleven v4, v3, and Multilingual v2.
* Add Hailuo 3 Highspeed (`hailuo3_highspeed`) and Lite (`hailuo3_lite`) model inputs.
* Add Seedance 2.5 4K output ratios.

## [4.26.0](https://github.com/runwayml/sdk-node/compare/v4.25.0...v4.26.0) (2026-11-11)


### Features

* add image-to-vector and text-to-music methods ([0518489](https://github.com/runwayml/sdk-node/commit/051848991b63d5faaad18285aaac568b776b0df9))


### Chores

* preserve existing SDK dependency lockfile ([48e6312](https://github.com/runwayml/sdk-node/commit/48e6312192a6509d78e475e46f867f636f2ce4fc))

## [4.25.0](https://github.com/runwayml/sdk-node/compare/v4.24.0...v4.25.0) (2026-11-11)


### Features

* add Seedream Layers and GPT Image 2.6 output controls ([2c791a8](https://github.com/runwayml/sdk-node/commit/2c791a86f80682541fb9c4fe187773c6450f9a6b))

## [4.24.0](https://github.com/runwayml/sdk-node/compare/v4.23.0...v4.24.0) (2026-10-23)

### Features

* Add Kling 4.0 text-to-video, image-to-video, and video-to-video generation.
* Support pixel output ratios for text-to-video and automatic 720p or 1080p sizing across Kling 4.0 endpoints.

## [4.23.0](https://github.com/runwayml/sdk-node/compare/v4.22.0...v4.23.0) (2026-10-23)


### Features

* add Nano Banana 2 Lite and expand image and video model support ([1f9d4c5](https://github.com/runwayml/sdk-node/commit/1f9d4c5cfe6d83a09a8e71d025d1ba05cd2bd5cd))
* add video-to-audio and newly released image and audio models ([7b94923](https://github.com/runwayml/sdk-node/commit/7b949238ec5fa221ea7dfe12b9088a28d01cb6ef))

## [4.22.0](https://github.com/runwayml/sdk-node/compare/v4.21.0...v4.22.0) (2026-10-13)


### Features

* add Ideogram 4.0 (`ideogram_4_0`) and Ideogram 4.5 (`ideogram_4_5`) to text-to-image

## [4.21.0](https://github.com/runwayml/sdk-node/compare/v4.20.1...v4.21.0) (2026-10-02)


### Features

* add Grok Imagine Video 1.5 Lite (`grok_imagine_1_5_lite`) to text-to-video and image-to-video
* add Eleven v4 (`eleven_v4`) text-to-speech

### Improvements

* add new audit-log event types (including `MemberJoinedViaDomain`, `UserGroupCreditCapUpdated`, `StudioSessionOpened`, `OrganizationAgentSandboxUpdated`, and ad-connection events) and their metadata fields
* add optional `cost` to workflow invocations, reported once every task in the run is terminal
* include `grok_imagine_1_5_lite` and `eleven_v4` in organization usage results

## [4.20.1](https://github.com/runwayml/sdk-node/compare/v4.20.0...v4.20.1) (2026-09-23)


### Features

* add GPT Image 2.5 Flare and Sunburst, including background, quality, output count, and tagged reference-image options
* add frame-rate enhancement with selectable target frame rates

### Improvements

* expose workflow node failure codes and document how to detect partial workflow runs
* represent unlimited organization model limits as `null`
* include AWS Marketplace subscription-linking events and additional audit-log metadata
* clarify HDR alpha-channel and ACEScg delivery behavior

## [4.20.0](https://github.com/runwayml/sdk-node/compare/v4.19.1...v4.20.0) (2026-09-03)


### Features

* add new models, image options, and audit-log actions ([60b27dc](https://github.com/runwayml/sdk-node/commit/60b27dc1aa9bdd6d5c78b600088ec9acefc4dc32))

## [4.19.1](https://github.com/runwayml/sdk-node/compare/v4.19.0...v4.19.1) (2026-09-02)


### Chores

* reject unknown router and Veo fields ([237cb37](https://github.com/runwayml/sdk-node/commit/237cb37e2a04e8aa772a02e46b86f89fc6fd79ea))

## [4.19.0](https://github.com/runwayml/sdk-node/compare/v4.18.0...v4.19.0) (2026-09-02)


### Features

* add image generation options ([d66571c](https://github.com/runwayml/sdk-node/commit/d66571c3fb80b05ca0bae1d1347ae667c9fbdae0))

## [4.18.0](https://github.com/runwayml/sdk-node/compare/v4.17.1...v4.18.0) (2026-09-01)


### Features

* add Seedance and Veo generation options ([37cdb70](https://github.com/runwayml/sdk-node/commit/37cdb707c53a28495ea72315e3bfeacee33945af))


### Bug Fixes

* **stlc:** back-sync when trees match but histories diverge ([821f4e2](https://github.com/runwayml/sdk-node/commit/821f4e2059b35becec4d71a66e32abdafce17ba0))
* **stlc:** back-sync when trees match but histories diverge ([28acba0](https://github.com/runwayml/sdk-node/commit/28acba0dd8054327b3b8e7bc678258b5e841fddc))
* **stlc:** no-op back-sync when staging already contains production ([8fd703a](https://github.com/runwayml/sdk-node/commit/8fd703a64a8fddc77332c330258444cbc2556a62))
* **stlc:** no-op back-sync when staging already contains production ([7a9d810](https://github.com/runwayml/sdk-node/commit/7a9d8103ef148bdc5d155140aef2558b38b23d76))

## [4.17.1](https://github.com/runwayml/sdk-node/compare/v4.17.0...v4.17.1) (2026-08-31)


### Bug Fixes

* cap media data URIs at 5MB ([7e69a65](https://github.com/runwayml/sdk-node/commit/7e69a65fec9c031b5dde2415827abc948ce59adb))

## [4.17.0](https://github.com/runwayml/sdk-node/compare/v4.16.2...v4.17.0) (2026-08-28)


### Features

* initial stlc build ([c73d393](https://github.com/runwayml/sdk-node/commit/c73d3939e9aa13986833c8cfe835a14944804f58))


### Bug Fixes

* format stlc workflows ([#5](https://github.com/runwayml/sdk-node/issues/5)) ([0c5ce92](https://github.com/runwayml/sdk-node/commit/0c5ce92f9e4fa10de4a2a4747df556771f791fb9))


### Chores

* **stlc:** add SDK repo workflows ([#4](https://github.com/runwayml/sdk-node/issues/4)) ([7ea0b39](https://github.com/runwayml/sdk-node/commit/7ea0b39ad753ca1b600d4e38bd124ad3bff552de))

## 4.16.2 (2026-08-26)

Full Changelog: [v4.16.1...v4.16.2](https://github.com/runwayml/sdk-node/compare/v4.16.1...v4.16.2)

### Bug Fixes

* **ci:** also publish on v* tag push ([3189089](https://github.com/runwayml/sdk-node/commit/3189089642114d256a359020b7958a67f46d639a))

## 4.16.1 (2026-08-25)

Full Changelog: [v4.16.0...v4.16.1](https://github.com/runwayml/sdk-node/compare/v4.16.0...v4.16.1)

## 4.16.0 (2026-08-24)

Full Changelog: [v4.15.0...v4.16.0](https://github.com/runwayml/sdk-node/compare/v4.15.0...v4.16.0)

### Features

* **api:** add videoToHdr (ruby) ([d9f546a](https://github.com/runwayml/sdk-node/commit/d9f546a458dae9a59498ae77fd847043dbd150a4))
* **api:** add HDR outputFormat on gen4.5 (text/image-to-video) and sdr_rec709_10bit on aleph2 ([d9f546a](https://github.com/runwayml/sdk-node/commit/d9f546a458dae9a59498ae77fd847043dbd150a4))
* **client:** make videoToHdr waitable ([95aee4a](https://github.com/runwayml/sdk-node/commit/95aee4a8e2d042f3ee972838bc171bd8ff59ae91))


### Bug Fixes

* **client:** restore uploads on RunwayML ([083a07d](https://github.com/runwayml/sdk-node/commit/083a07d0d6713aaad39d8505464c431d59e1af6e))

## 4.15.0 (2026-08-18)

Full Changelog: [v4.14.0...v4.15.0](https://github.com/runwayml/sdk-node/compare/v4.14.0...v4.15.0)

### Features

* **api:** add 1080p on seedance2_5 (text/image/video-to-video) ([f91bbd2](https://github.com/runwayml/sdk-node/commit/f91bbd2c713b51406ac0c67d223dcff25cc68d55))
* **api:** add grok_imagine_1_5 (text/image-to-video) ([f91bbd2](https://github.com/runwayml/sdk-node/commit/f91bbd2c713b51406ac0c67d223dcff25cc68d55))
* **api:** add grok_imagine_image_2 (text-to-image) ([f91bbd2](https://github.com/runwayml/sdk-node/commit/f91bbd2c713b51406ac0c67d223dcff25cc68d55))

## 4.14.0 (2026-08-07)

Full Changelog: [v4.13.2...v4.14.0](https://github.com/runwayml/sdk-node/compare/v4.13.2...v4.14.0)

### Features

* **api:** add hailuo3 and seedance2_5 (text/image/video-to-video) ([fc9fbdf](https://github.com/runwayml/sdk-node/commit/fc9fbdf3757789176250a597021e96d60e943bfe))
* **api:** add eleven_v3 text-to-speech ([329e6cc](https://github.com/runwayml/sdk-node/commit/329e6cc1b562daa715d93f8845bc3d1b9d51723c))
* **api:** add Model Router request history and capacity fallback ([fc9fbdf](https://github.com/runwayml/sdk-node/commit/fc9fbdf3757789176250a597021e96d60e943bfe))
* **api:** add organization webapp usage and audit logs ([fc9fbdf](https://github.com/runwayml/sdk-node/commit/fc9fbdf3757789176250a597021e96d60e943bfe))
* **api:** expose task cost / estimatedCost on retrieve ([fc9fbdf](https://github.com/runwayml/sdk-node/commit/fc9fbdf3757789176250a597021e96d60e943bfe))
* **api:** add text-to-image grounding ([fc9fbdf](https://github.com/runwayml/sdk-node/commit/fc9fbdf3757789176250a597021e96d60e943bfe))

## 4.13.2 (2026-07-30)

Full Changelog: [v4.13.1...v4.13.2](https://github.com/runwayml/sdk-node/compare/v4.13.1...v4.13.2)

### Bug Fixes

* **stlc:** stop hand-edited CI workflows from blocking seals and builds ([34bf648](https://github.com/runwayml/sdk-node/commit/34bf648bcc7d9b6c4fb25c68a2b6312811b9245b))

## 4.13.1 (2026-07-28)

Full Changelog: [v4.13.0...v4.13.1](https://github.com/runwayml/sdk-node/compare/v4.13.0...v4.13.1)

### Chores

* **internal:** codegen related update ([56fa5ae](https://github.com/runwayml/sdk-node/commit/56fa5ae3e85c3529acd0e4b676e8307edebacc5a))

## 4.13.0 (2026-07-27)

Full Changelog: [v4.12.0...v4.13.0](https://github.com/runwayml/sdk-node/compare/v4.12.0...v4.13.0)

### Features

* **api:** Update OpenAPI copy for asset URL and media field descriptions ([1cd194d](https://github.com/runwayml/sdk-node/commit/1cd194da0e0e4728b7fcc146fd85426859e4163c))

## 4.12.0 (2026-07-23)

Full Changelog: [v4.11.0...v4.12.0](https://github.com/runwayml/sdk-node/compare/v4.11.0...v4.12.0)

### Features

* **api:** add Model Router image and audio generation ([fcf6b45](https://github.com/runwayml/sdk-node/commit/fcf6b458f5dac025834a26b68098e175d0677916))
* **api:** expose generate image and audio endpoints ([babe552](https://github.com/runwayml/sdk-node/commit/babe5528cccd693ec6e30f94db59ffa5b3e708c0))


### Bug Fixes

* **client:** make generate.image and generate.audio responses awaitable ([331945f](https://github.com/runwayml/sdk-node/commit/331945fe026d13ea866d8888c00ec5195a3408c7))

## 4.11.0 (2026-07-21)

Full Changelog: [v4.10.0...v4.11.0](https://github.com/runwayml/sdk-node/compare/v4.10.0...v4.11.0)

### Features

* **api:** add Model Router CRUD and routed video generation ([48477a0](https://github.com/runwayml/sdk-node/commit/48477a0707fe103d36df277fd387bb446b2b2961))
* **stlc:** configurable CI runner and private-production-repo support in workflow templates ([7d32a50](https://github.com/runwayml/sdk-node/commit/7d32a50f43bd87fd47b0a4cf019f79ee0892f94a))


### Bug Fixes

* **client:** make generate.video responses awaitable ([73d3025](https://github.com/runwayml/sdk-node/commit/73d30259966bf4ab280f273d3a232c878bb7c15f))

## 4.10.0 (2026-07-13)

Full Changelog: [v4.9.1...v4.10.0](https://github.com/runwayml/sdk-node/compare/v4.9.1...v4.10.0)

### Features

* **api:** Seedream 5 Pro/Lite + negativePrompt for Veo models ([6faf410](https://github.com/runwayml/sdk-node/commit/6faf4102bb5dc74b1d488bcc9c9a6d37e17ef6e4))

## 4.9.1 (2026-07-10)

Full Changelog: [v4.9.0...v4.9.1](https://github.com/runwayml/sdk-node/compare/v4.9.0...v4.9.1)

### Bug Fixes

* **ci:** bump @arethetypeswrong/cli to ^0.18.0 and run CI workflows on Node 24 ([ebc9c04](https://github.com/runwayml/sdk-node/commit/ebc9c046933586d6de8f48e81957c2651e702a58))


### Chores

* **internal:** codegen related update ([b1b5c4c](https://github.com/runwayml/sdk-node/commit/b1b5c4cd3aa88b6716a94733618aae4d3023c80e))

## 4.9.0 (2026-07-06)

Full Changelog: [v4.8.0...v4.9.0](https://github.com/runwayml/sdk-node/compare/v4.8.0...v4.9.0)

### Features

* **api:** add ad_localization recipe ([85101d8](https://github.com/runwayml/sdk-node/commit/85101d8c177a9053b631238adaabb3d38875dfaa))

## 4.8.0 (2026-07-06)

Full Changelog: [v4.7.0...v4.8.0](https://github.com/runwayml/sdk-node/compare/v4.7.0...v4.8.0)

### Features

* **api:** add realtime session external integrations ([75478c6](https://github.com/runwayml/sdk-node/commit/75478c6b00f8189d0d2e82caae6c3f4a25df2d65))

## 4.7.0 (2026-07-06)

Full Changelog: [v4.6.0...v4.7.0](https://github.com/runwayml/sdk-node/compare/v4.6.0...v4.7.0)

### Features

* **api:** add seed_audio model ([dd919c1](https://github.com/runwayml/sdk-node/commit/dd919c1bca08e47fb51182f5215a3a8b2c283290))

## 4.6.0 (2026-07-06)

Full Changelog: [v4.5.0...v4.6.0](https://github.com/runwayml/sdk-node/compare/v4.5.0...v4.6.0)

### Features

* **api:** add seedance2_mini and gemini_omni_flash models ([8f263e6](https://github.com/runwayml/sdk-node/commit/8f263e608ea327aa73f7146d8639460453e9faf3))

## 4.5.0 (2026-07-06)

Full Changelog: [v4.4.0...v4.5.0](https://github.com/runwayml/sdk-node/compare/v4.4.0...v4.5.0)

### Features

* **api:** add outputCount and quality to marketing stock image ([aa5085b](https://github.com/runwayml/sdk-node/commit/aa5085beaa42b0ca67d83dc5fa02b8634b970f4c))

## 4.4.0 (2026-06-26)

Full Changelog: [v4.3.0...v4.4.0](https://github.com/runwayml/sdk-node/compare/v4.3.0...v4.4.0)

### Features

* **api:** add magnific video upscale model ([fbd973e](https://github.com/runwayml/sdk-node/commit/fbd973eb98673f10fd119f27002c145ce2ac875d))
* **client:** make video upscale waitable ([861ba9b](https://github.com/runwayml/sdk-node/commit/861ba9b60c22f4567adc67cce62b6582d36c6ea1))


### Chores

* **client:** remove redundant video upscale class doc ([6431221](https://github.com/runwayml/sdk-node/commit/6431221f159570437a7e57ae23ee43f6fd87cd36))

## 4.3.0 (2026-06-25)

Full Changelog: [v4.2.0...v4.3.0](https://github.com/runwayml/sdk-node/compare/v4.2.0...v4.3.0)

### Features

* **api:** document product_ad 2026-07 ([afdb3e3](https://github.com/runwayml/sdk-node/commit/afdb3e356c84af9cb0be6ccb512622fd2bc14e77))

## 4.2.0 (2026-06-17)

Full Changelog: [v4.1.0...v4.2.0](https://github.com/runwayml/sdk-node/compare/v4.1.0...v4.2.0)

### Features

* **api:** Recipes, aleph2 range ([05ae79c](https://github.com/runwayml/sdk-node/commit/05ae79c87f5bfc60545c5e8271a9f19c29728085))
* **client:** add recipe endpoints to config ([8509e2b](https://github.com/runwayml/sdk-node/commit/8509e2bf6a6350873e69186e01a6bf71121f0a1c))
* **client:** Make recipes waitable ([2806992](https://github.com/runwayml/sdk-node/commit/2806992850b4bacdd24afa5154e63cbcb2c06e52))


### Bug Fixes

* **api:** remove range param ([a602a48](https://github.com/runwayml/sdk-node/commit/a602a48b1a6eef9bdc845f09851fa58100c2d155))
* **client:** send content-type header for requests with an omitted optional body ([b26f126](https://github.com/runwayml/sdk-node/commit/b26f126323c83fca99555e7b897fcda048ccd098))

## 4.1.0 (2026-06-12)

Full Changelog: [v4.0.0...v4.1.0](https://github.com/runwayml/sdk-node/compare/v4.0.0...v4.1.0)

### Features

* **api:** add outpaint support for Aleph 2.0 ([d284d71](https://github.com/runwayml/sdk-node/commit/d284d71739594c1c4e9d4f55550acf65bbbdfcf5))

## 4.0.0 (2026-06-10)

Full Changelog: [v3.24.0...v4.0.0](https://github.com/runwayml/sdk-node/compare/v3.24.0...v4.0.0)

### Features

* **api:** Add new avatar and voice routes ([b5b1eee](https://github.com/runwayml/sdk-node/commit/b5b1eeea557f372922784ff83b9a4ded247aaf43))


### Bug Fixes

* **api:** update the right config file this time ([33352d8](https://github.com/runwayml/sdk-node/commit/33352d8f893cbdee97331dc102c24f349207451d))

## 3.24.0 (2026-06-05)

Full Changelog: [v3.23.0...v3.24.0](https://github.com/runwayml/sdk-node/compare/v3.23.0...v3.24.0)

### Features

* **api:** seedance2_fast ([0450faa](https://github.com/runwayml/sdk-node/commit/0450faaf4881877119a2eb20b77f87717a978a3e))

## 3.23.0 (2026-06-04)

Full Changelog: [v3.22.0...v3.23.0](https://github.com/runwayml/sdk-node/compare/v3.22.0...v3.23.0)

### Features

* **api:** SD2, HH1 ([02c1d41](https://github.com/runwayml/sdk-node/commit/02c1d41630f75806c050cc650379076e9f994b0e))

## 3.22.0 (2026-06-02)

Full Changelog: [v3.21.1...v3.22.0](https://github.com/runwayml/sdk-node/compare/v3.21.1...v3.22.0)

### Features

* **api:** Aleph2 ([d05ce4d](https://github.com/runwayml/sdk-node/commit/d05ce4dcfe8d92a730c4a2ce75f93541c252a03f))
* **api:** Image upscale endpoint ([5ffa7b9](https://github.com/runwayml/sdk-node/commit/5ffa7b980e2e06db13579915d515e15bed637b3b))


### Bug Fixes

* **client:** Awaitable task output on image upscale ([d07cebf](https://github.com/runwayml/sdk-node/commit/d07cebf8ba10d9324043eb4f087a703c2fb01a69))

## 3.21.1 (2026-05-27)

Full Changelog: [v3.21.0...v3.21.1](https://github.com/runwayml/sdk-node/compare/v3.21.0...v3.21.1)

### Bug Fixes

* **typescript:** upgrade tsc-multi so that it works with Node 26 ([6e0b05d](https://github.com/runwayml/sdk-node/commit/6e0b05debb72d3db72c67ec85fb4fda8d3c266e2))


### Chores

* **internal:** codegen related update ([7b6e5ce](https://github.com/runwayml/sdk-node/commit/7b6e5cec92c78550f717d7f7f1ffdc65461515b1))
* **tests:** remove redundant File import ([dad721a](https://github.com/runwayml/sdk-node/commit/dad721a84307ba47560416440119425dcdff1d91))

## 3.21.0 (2026-05-08)

Full Changelog: [v3.20.0...v3.21.0](https://github.com/runwayml/sdk-node/compare/v3.20.0...v3.21.0)

### Features

* **api:** gemini 3 pro ([0e52cd7](https://github.com/runwayml/sdk-node/commit/0e52cd77d928ca457a45bf6131993a0953eee054))
* **api:** gpt_image_2 ([7142bed](https://github.com/runwayml/sdk-node/commit/7142bede9ea57808b19377e769e5dfe7d88a5780))
* support setting headers via env ([fd0b1fc](https://github.com/runwayml/sdk-node/commit/fd0b1fc5d4b807c466a64f272cce71be2501f7b9))


### Bug Fixes

* **api:** Fix bad extra param ([eb6acce](https://github.com/runwayml/sdk-node/commit/eb6accef3dbe64b7f6b5b06cdbb91ca587ba16bf))


### Chores

* **format:** run eslint and prettier separately ([8b06cf1](https://github.com/runwayml/sdk-node/commit/8b06cf1c0bdc98f291b1b68c0ea4243d452f5dcb))
* **formatter:** run prettier and eslint separately ([baf477f](https://github.com/runwayml/sdk-node/commit/baf477fa9baf858505fd72f53619e085bcf7d26c))
* **internal:** codegen related update ([ac413d7](https://github.com/runwayml/sdk-node/commit/ac413d70879a75188a86adb98749dd91d06be4c1))
* **internal:** more robust bootstrap script ([e60ad62](https://github.com/runwayml/sdk-node/commit/e60ad623e60878b0425706e277ef06a0589dbe0c))
* redact api-key headers in debug logs ([4cf3d0c](https://github.com/runwayml/sdk-node/commit/4cf3d0c393bcacfb68086d032c5b0c13b4e51257))
* **tests:** bump steady to v0.22.1 ([3dfcb66](https://github.com/runwayml/sdk-node/commit/3dfcb6637961c5d8781c2e29a4a5b1598b16aaf3))

## 3.20.0 (2026-04-15)

Full Changelog: [v3.19.0...v3.20.0](https://github.com/runwayml/sdk-node/compare/v3.19.0...v3.20.0)

### Features

* **api:** seedance2 ([cbaaf3c](https://github.com/runwayml/sdk-node/commit/cbaaf3c42efd8bbd4471b94c4e389f86748e0226))


### Bug Fixes

* **api:** remove spurious api param ([bde5309](https://github.com/runwayml/sdk-node/commit/bde5309f727e6d15f8edef2a8837402b3ff85b06))


### Chores

* **internal:** codegen related update ([3257fe4](https://github.com/runwayml/sdk-node/commit/3257fe4ee47cedeea5a65009d37d92919716927b))

## 3.19.0 (2026-04-10)

Full Changelog: [v3.18.0...v3.19.0](https://github.com/runwayml/sdk-node/compare/v3.18.0...v3.19.0)

### Features

* add polling support to avatarVideos.create() ([6c289fc](https://github.com/runwayml/sdk-node/commit/6c289fc8a57912a81bce89d509e76d24ec30ed08))
* **api:** add avatar_videos resource ([c435fa0](https://github.com/runwayml/sdk-node/commit/c435fa0edcc1684739ec79d53e67f9baa10386ee))


### Chores

* **internal:** codegen related update ([1d2744c](https://github.com/runwayml/sdk-node/commit/1d2744ca0a51f602de14c16a552c0c677815f373))
* pin GitHub Actions to full commit SHAs ([95c0349](https://github.com/runwayml/sdk-node/commit/95c0349195255bb61faf0a719fa409610afac918))

## 3.18.0 (2026-04-01)

Full Changelog: [v3.17.0...v3.18.0](https://github.com/runwayml/sdk-node/compare/v3.17.0...v3.18.0)

### Features

* **api:** add tools parameter to realtime sessions ([3ca95a7](https://github.com/runwayml/sdk-node/commit/3ca95a7d79eb510b1156d3bd02ba3554109be274))


### Bug Fixes

* **internal:** gitignore generated `oidc` dir ([4beb1b1](https://github.com/runwayml/sdk-node/commit/4beb1b1826a5763cd28c966c705b270e5c89c501))


### Chores

* **internal:** codegen related update ([5923778](https://github.com/runwayml/sdk-node/commit/5923778aefb50508e2b61ac31368e127d96ab22e))
* **internal:** update multipart form array serialization ([6034e99](https://github.com/runwayml/sdk-node/commit/6034e9945f15a789984853fcc1911bc04cdda8c4))
* **tests:** bump steady to v0.20.1 ([20342cd](https://github.com/runwayml/sdk-node/commit/20342cd1f609dcdef034a6b24fcbf3843c3459b9))
* **tests:** bump steady to v0.20.2 ([6cd7202](https://github.com/runwayml/sdk-node/commit/6cd7202bad8927cfa12a8bdf69f007c310ce71da))

## 3.17.0 (2026-03-25)

Full Changelog: [v3.16.0...v3.17.0](https://github.com/runwayml/sdk-node/compare/v3.16.0...v3.17.0)

### Features

* **api:** add workflow invocation polling support ([c05733c](https://github.com/runwayml/sdk-node/commit/c05733cc5753b1f7d72e85168cfb321707b1494f))
* **api:** add workflows and workflow invocations resources ([6aa098e](https://github.com/runwayml/sdk-node/commit/6aa098e3ba74be27f8d49c52fcfefc39447af79b))


### Chores

* **ci:** skip lint on metadata-only changes ([80ce659](https://github.com/runwayml/sdk-node/commit/80ce6596ed45087d5bedb61dce9db065d898610f))
* **internal:** update gitignore ([6dc6507](https://github.com/runwayml/sdk-node/commit/6dc6507fdb901cfd58f60284182d0065419e64e0))
* **tests:** bump steady to v0.19.4 ([8d37113](https://github.com/runwayml/sdk-node/commit/8d37113cff2c0c37621f5e3d62aefb1654facb78))
* **tests:** bump steady to v0.19.5 ([515e736](https://github.com/runwayml/sdk-node/commit/515e7362611ffaec52882c020130e7c904962b78))
* **tests:** bump steady to v0.19.6 ([1363c44](https://github.com/runwayml/sdk-node/commit/1363c447d7bc7add2684d5e98a3ad20883a782af))
* **tests:** bump steady to v0.19.7 ([f628805](https://github.com/runwayml/sdk-node/commit/f6288059be86ff9ed4d60533e8437ed812748b90))


### Refactors

* introduce dedicated error types for workflow invocation polling ([3153b42](https://github.com/runwayml/sdk-node/commit/3153b42db14762a8e288b920fd9fca2190d9e05a))
* **tests:** switch from prism to steady ([0f4e7e8](https://github.com/runwayml/sdk-node/commit/0f4e7e86b48708beaa4ba844f53f5cb5b7e0ad98))

## 3.16.0 (2026-03-18)

Full Changelog: [v3.15.1...v3.16.0](https://github.com/runwayml/sdk-node/compare/v3.15.1...v3.16.0)

### Features

* **api:** Add document update endpoint ([defeffa](https://github.com/runwayml/sdk-node/commit/defeffa9a7836920f286a3ab0f489c8279a3efce))

## 3.15.1 (2026-03-16)

Full Changelog: [v3.15.0...v3.15.1](https://github.com/runwayml/sdk-node/compare/v3.15.0...v3.15.1)

### Bug Fixes

* **client:** preserve URL params already embedded in path ([10b9137](https://github.com/runwayml/sdk-node/commit/10b91375950cc1e6b6b89cbb0288a62b1ffebcc0))


### Chores

* **ci:** skip uploading artifacts on stainless-internal branches ([c3a0315](https://github.com/runwayml/sdk-node/commit/c3a0315d591480cb483482e19a21174294a9fa0a))
* **internal:** tweak CI branches ([942988d](https://github.com/runwayml/sdk-node/commit/942988ddd4321673bd15041b5019b8a442d51218))
* **internal:** update dependencies to address dependabot vulnerabilities ([b74d839](https://github.com/runwayml/sdk-node/commit/b74d8390c9deb4700da9f9cde539d0e1d5bc0766))

## 3.15.0 (2026-03-06)

Full Changelog: [v3.14.3...v3.15.0](https://github.com/runwayml/sdk-node/compare/v3.14.3...v3.15.0)

### Features

* **api:** add avatar, voice, document, and realtime session endpoints ([9534a7e](https://github.com/runwayml/sdk-node/commit/9534a7e892b9b11d7c2420a0b79b4c065b820a42))


### Bug Fixes

* fix request delays for retrying to be more respectful of high requested delays ([0a0a653](https://github.com/runwayml/sdk-node/commit/0a0a653562760410cbe9425ab6ef118ee8682546))


### Chores

* **docs:** add missing descriptions ([322c513](https://github.com/runwayml/sdk-node/commit/322c513a65a9250c65215cc636ee1ca061c1592a))
* **internal:** move stringifyQuery implementation to internal function ([bdc20f1](https://github.com/runwayml/sdk-node/commit/bdc20f12c6558a6f405f0790b1601d4bbf2b9078))
* **test:** do not count install time for mock server timeout ([a5761c0](https://github.com/runwayml/sdk-node/commit/a5761c04cc605146aa284eeefcaf1f23bd7ab0ff))

## 3.14.3 (2026-02-23)

Full Changelog: [v3.14.2...v3.14.3](https://github.com/runwayml/sdk-node/compare/v3.14.2...v3.14.3)

### Chores

* update SDK settings ([33d29dc](https://github.com/runwayml/sdk-node/commit/33d29dc4cf285d901ad009072d62c27d3d9d5c87))
* update SDK settings ([5729c74](https://github.com/runwayml/sdk-node/commit/5729c74a33e032e12b36e5afc95aaabfbc3d62ad))
* update SDK settings ([e412022](https://github.com/runwayml/sdk-node/commit/e412022ebbee63a25d68a053949b35668668c4ca))

## 3.14.2 (2026-02-23)

Full Changelog: [v3.14.1...v3.14.2](https://github.com/runwayml/sdk-node/compare/v3.14.1...v3.14.2)

### Bug Fixes

* **docs/contributing:** correct pnpm link command ([6ef2e72](https://github.com/runwayml/sdk-node/commit/6ef2e72b83770f631461812d09ef279cd9df99f3))


### Chores

* **internal/client:** fix form-urlencoded requests ([5f9ef37](https://github.com/runwayml/sdk-node/commit/5f9ef3706dd70eb0a1a95a26f01d7e08bcced1c6))
* update mock server docs ([3eece21](https://github.com/runwayml/sdk-node/commit/3eece21562712a0619b67de364dbc57041089dbb))

## 3.14.1 (2026-02-13)

Full Changelog: [v3.14.0...v3.14.1](https://github.com/runwayml/sdk-node/compare/v3.14.0...v3.14.1)

### Bug Fixes

* **api:** Remove invalid 4.5 i2v ratio ([445c547](https://github.com/runwayml/sdk-node/commit/445c547bfe5ca956c3b65b0f55ed6bce6f3d6375))

## 3.14.0 (2026-02-12)

Full Changelog: [v3.13.0...v3.14.0](https://github.com/runwayml/sdk-node/compare/v3.13.0...v3.14.0)

### Features

* **api:** Gen-4.5 t2v+i2v ([dca7320](https://github.com/runwayml/sdk-node/commit/dca732027218879d0e6c2e000bfa68c96793ebd8))


### Bug Fixes

* **client:** avoid removing abort listener too early ([5b9cfe9](https://github.com/runwayml/sdk-node/commit/5b9cfe9bb2930300250f70418ec2784074db3908))


### Chores

* **client:** restructure abort controller binding ([72b0d5a](https://github.com/runwayml/sdk-node/commit/72b0d5ac5383ea1f667d578a4d41e33dc3b9d1af))
* **internal:** avoid type checking errors with ts-reset ([2fecbbf](https://github.com/runwayml/sdk-node/commit/2fecbbf2c2d6857a25a6c6829a034ce8a2e1ab1c))

## 3.13.0 (2026-02-03)

Full Changelog: [v3.12.0...v3.13.0](https://github.com/runwayml/sdk-node/compare/v3.12.0...v3.13.0)

### Features

* **api:** Deprecate v2v ratio ([59dacf5](https://github.com/runwayml/sdk-node/commit/59dacf52a52f4d9dd706305448c834dcf9286146))


### Bug Fixes

* **client:** avoid memory leak with abort signals ([71a3c3f](https://github.com/runwayml/sdk-node/commit/71a3c3f14dac8533af93206a5bf0b914d82e9e58))


### Chores

* **ci:** upgrade `actions/github-script` ([e9e6329](https://github.com/runwayml/sdk-node/commit/e9e6329cdb7dbe97cc93d2881cb6b6e37897a1b8))
* **client:** do not parse responses with empty content-length ([750bb75](https://github.com/runwayml/sdk-node/commit/750bb7514b888c70b90335d72ea51b5559c204d1))
* **internal:** update `actions/checkout` version ([1b556a4](https://github.com/runwayml/sdk-node/commit/1b556a470410c8fa3aa656d1ee07694590721c88))

## 3.12.0 (2026-01-17)

Full Changelog: [v3.11.0...v3.12.0](https://github.com/runwayml/sdk-node/compare/v3.11.0...v3.12.0)

### Features

* **api:** Remove video_upscale resource ([5faaa58](https://github.com/runwayml/sdk-node/commit/5faaa5818b2654d067bbe84d502061dac24a46b6))
* **api:** Sunset upscale endpoint ([76beaa9](https://github.com/runwayml/sdk-node/commit/76beaa91fac29ca3efaab369754927b96a020b37))


### Bug Fixes

* **mcp:** correct code tool API endpoint ([57d4a99](https://github.com/runwayml/sdk-node/commit/57d4a9902807f0ef52fc5bba9e7f86458db8662f))
* **mcp:** return correct lines on typescript errors ([35fd83a](https://github.com/runwayml/sdk-node/commit/35fd83aeda8a6dff376a3210226ec53590874ba4))


### Chores

* break long lines in snippets into multiline ([08bfc7d](https://github.com/runwayml/sdk-node/commit/08bfc7d7bb67f864d847296917f0778096a2ffc6))
* **internal:** codegen related update ([7d38c14](https://github.com/runwayml/sdk-node/commit/7d38c1491bbb0738bb6e3035cc8ca830a45e5756))
* **internal:** codegen related update ([fd24c92](https://github.com/runwayml/sdk-node/commit/fd24c92b95e3b735ef44f6c4839fbe059e873d3d))
* **internal:** codegen related update ([7b0ad37](https://github.com/runwayml/sdk-node/commit/7b0ad372c8d4c9d46b7a5164c30f11d50f242bdf))
* **internal:** upgrade babel, qs, js-yaml ([07dcaf5](https://github.com/runwayml/sdk-node/commit/07dcaf56b0a45fd0a64004c42269bde5eef48cba))

## 3.11.0 (2025-12-04)

Full Changelog: [v3.10.0...v3.11.0](https://github.com/runwayml/sdk-node/compare/v3.10.0...v3.11.0)

### Features

* **api:** Remove unreleased model ([d0a9870](https://github.com/runwayml/sdk-node/commit/d0a98707a7b62e914c09d5c5bf2dd91008f3e2bd))

## 3.10.0 (2025-12-04)

Full Changelog: [v3.9.0...v3.10.0](https://github.com/runwayml/sdk-node/compare/v3.9.0...v3.10.0)

### Features

* **api:** Autogen spec updates ([9ff692a](https://github.com/runwayml/sdk-node/commit/9ff692a459c6a03ca2fc8f45e524ca4e31adf369))
* **api:** Revert G3P changes ([f4210e4](https://github.com/runwayml/sdk-node/commit/f4210e4fbb1ebf6b2c585597ef5e64888366b869))

## 3.9.0 (2025-12-03)

Full Changelog: [v3.8.0...v3.9.0](https://github.com/runwayml/sdk-node/compare/v3.8.0...v3.9.0)

### Features

* **api:** gemini_3_pro t2i ([e714636](https://github.com/runwayml/sdk-node/commit/e714636f7a1a94cde1df221ad93ccbea1c27fe49))
* **client:** Handle new discriminated task responses ([2d36d8a](https://github.com/runwayml/sdk-node/commit/2d36d8adf67e0e69e9c7d468e45262bf1e4f86e1))
* **client:** waitForTaskOutput only returns successes ([11ed209](https://github.com/runwayml/sdk-node/commit/11ed20962ac3a302cef45d3f50007a90ec5e7a16))


### Chores

* **client:** fix logger property type ([4988e7f](https://github.com/runwayml/sdk-node/commit/4988e7f27af07ab4e7ec702f8863da79d7c7e0a5))
* **internal:** upgrade eslint ([fdc5077](https://github.com/runwayml/sdk-node/commit/fdc50772b5ede0c11da8aa24dcabe3c975b7af8b))

## 3.8.0 (2025-11-17)

Full Changelog: [v3.7.0...v3.8.0](https://github.com/runwayml/sdk-node/compare/v3.7.0...v3.8.0)

### Features

* **api:** veo3.1 audio parameter ([cdb64ac](https://github.com/runwayml/sdk-node/commit/cdb64ac931d32f0dcff5d308d8f9759ef65cf27c))

## 3.7.0 (2025-11-04)

Full Changelog: [v3.6.0...v3.7.0](https://github.com/runwayml/sdk-node/compare/v3.6.0...v3.7.0)

### Features

* **api:** Support ephemeral uploads ([95f5a53](https://github.com/runwayml/sdk-node/commit/95f5a53cbcab4d458b45c209cc5b20960a163a90))

## 3.6.0 (2025-11-04)

Full Changelog: [v3.5.0...v3.6.0](https://github.com/runwayml/sdk-node/compare/v3.5.0...v3.6.0)

### Features

* **api:** Update discriminated union schema ([032d6e6](https://github.com/runwayml/sdk-node/commit/032d6e631b606660a5edc070dc8162969fa9a480))

## 3.5.0 (2025-10-22)

Full Changelog: [v3.4.0...v3.5.0](https://github.com/runwayml/sdk-node/compare/v3.4.0...v3.5.0)

### Features

* **api:** Add speech to speech ([1ce9142](https://github.com/runwayml/sdk-node/commit/1ce91425fe6e0973c160d8786111a4e2eb9cb327))
* **api:** Added speech to speech ([35ac252](https://github.com/runwayml/sdk-node/commit/35ac2527980a38e4d7f2a331aa244e7fa143c9aa))

## 3.4.0 (2025-10-15)

Full Changelog: [v3.3.0...v3.4.0](https://github.com/runwayml/sdk-node/compare/v3.3.0...v3.4.0)

### Features

* **api:** Veo 3.1 and Veo 3.1 Fast ([08cbe3f](https://github.com/runwayml/sdk-node/commit/08cbe3f3224e194143981fb5a659202eb164ebce))


### Bug Fixes

* **api:** Add missing 1080p sizes ([fec9e11](https://github.com/runwayml/sdk-node/commit/fec9e11944cde2feda5bca7dc041821bff6b8ccd))

## 3.3.0 (2025-10-14)

Full Changelog: [v3.2.0...v3.3.0](https://github.com/runwayml/sdk-node/compare/v3.2.0...v3.3.0)

### Features

* **api:** Voice dubbing and isolation ([bf7fc6b](https://github.com/runwayml/sdk-node/commit/bf7fc6b16aa67fb24a1a25027bac07fb628becdf))

## 3.2.0 (2025-10-09)

Full Changelog: [v3.1.0...v3.2.0](https://github.com/runwayml/sdk-node/compare/v3.1.0...v3.2.0)

### Features

* **api:** Sound effects endpoint ([fbe6046](https://github.com/runwayml/sdk-node/commit/fbe6046fe7ca8b3edbe3724c5408388e834f8fbd))

## 3.1.0 (2025-10-08)

Full Changelog: [v3.0.0...v3.1.0](https://github.com/runwayml/sdk-node/compare/v3.0.0...v3.1.0)

### Features

* **api:** Additional i2v durations ([af836ea](https://github.com/runwayml/sdk-node/commit/af836ea43411550336a7e70fd99f3174a44acf5e))


### Chores

* **internal:** use npm pack for build uploads ([4c6267b](https://github.com/runwayml/sdk-node/commit/4c6267b836a822dd7951f71253769485a93a9289))
* **jsdoc:** fix [@link](https://github.com/link) annotations to refer only to parts of the package‘s public interface ([62fea83](https://github.com/runwayml/sdk-node/commit/62fea835ed07e4883d38b892445053a232460dd6))

## 3.0.0 (2025-10-02)

Full Changelog: [v2.11.0...v3.0.0](https://github.com/runwayml/sdk-node/compare/v2.11.0...v3.0.0)

### Features

* **api:** Finish migrating to typescript sdk ([b976d4f](https://github.com/runwayml/sdk-node/commit/b976d4fbdac3ec909ed5b4bfe9e42a23193fc6e0))
* **api:** Typescript migration ([6370065](https://github.com/runwayml/sdk-node/commit/6370065c3a742826659dc3992a905dd03aa4c12e))
* **docs:** Update docs URL ([7567419](https://github.com/runwayml/sdk-node/commit/7567419a49735c3e5d113af40abc0b30ba219b14))
* **internal:** Cleanup, migration docs ([07ce643](https://github.com/runwayml/sdk-node/commit/07ce6439e318a00f6908bd850f9892e58a4643ef))


### Performance Improvements

* faster formatting ([a477bba](https://github.com/runwayml/sdk-node/commit/a477bba28debf6fa9551bfe7f9691bff45d9fed3))


### Chores

* **internal:** codegen related update ([cdb4b77](https://github.com/runwayml/sdk-node/commit/cdb4b77ca766f1788c8d726e7454a36479101777))
* **internal:** deps ([0681485](https://github.com/runwayml/sdk-node/commit/0681485b9f38c225a5259a93d2a3ce52488186cf))
* **internal:** fix incremental formatting in some cases ([7e9407f](https://github.com/runwayml/sdk-node/commit/7e9407fa2c29f69abfbd0c15c6c5420bd132020a))
* **internal:** ignore .eslintcache ([6b139ec](https://github.com/runwayml/sdk-node/commit/6b139ec1ad523c34f756c3e2d028f97e1e3a46e2))
* **internal:** remove .eslintcache ([102dc0e](https://github.com/runwayml/sdk-node/commit/102dc0e33784456e861c7beb27b1fe5d134ff3aa))
* **internal:** remove deprecated `compilerOptions.baseUrl` from tsconfig.json ([c6e93d7](https://github.com/runwayml/sdk-node/commit/c6e93d7923d213fc50f889321f685bc1698c2669))

## 2.11.0 (2025-09-23)

Full Changelog: [v2.10.1...v2.11.0](https://github.com/runwayml/sdk-node/compare/v2.10.1...v2.11.0)

### Features

* **api:** Text to Speech update ([ea48b24](https://github.com/runwayml/sdk-node/commit/ea48b240012443e7f60842e7a2b1dc53de236da7))
* **client:** Make t2s awaitable ([8918e88](https://github.com/runwayml/sdk-node/commit/8918e88a3cb7db46db145e29eac10252f3835ebd))

## 2.10.1 (2025-09-20)

Full Changelog: [v2.10.0...v2.10.1](https://github.com/runwayml/sdk-node/compare/v2.10.0...v2.10.1)

### Chores

* do not install brew dependencies in ./scripts/bootstrap by default ([7ba15a3](https://github.com/runwayml/sdk-node/commit/7ba15a38193aee310223080720d2a3b9cd245a7c))

## 2.10.0 (2025-09-11)

Full Changelog: [v2.9.0...v2.10.0](https://github.com/runwayml/sdk-node/compare/v2.9.0...v2.10.0)

### Features

* **api:** Add Gemini 2.5 Flash Image to t2i ([d4a6bab](https://github.com/runwayml/sdk-node/commit/d4a6bab65c4a49c5497691d7a2095c6f1f57a4d7))

## 2.9.0 (2025-09-10)

Full Changelog: [v2.8.3...v2.9.0](https://github.com/runwayml/sdk-node/compare/v2.8.3...v2.9.0)

### Features

* **api:** Update t2v parameters ([b306edc](https://github.com/runwayml/sdk-node/commit/b306edc37de4cca599e302838e2cdb6d366c650b))
* **api:** Veo3 integration ([f882fe6](https://github.com/runwayml/sdk-node/commit/f882fe69dc5332772d757c9854597aa555b8f108))
* **client:** Make t2v waitable ([be48f62](https://github.com/runwayml/sdk-node/commit/be48f6283e4bf15a8932cb807287d7da80ae2721))

## 2.8.3 (2025-09-09)

Full Changelog: [v2.8.2...v2.8.3](https://github.com/runwayml/sdk-node/compare/v2.8.2...v2.8.3)

### Bug Fixes

* coerce nullable values to undefined ([009871a](https://github.com/runwayml/sdk-node/commit/009871a4cb8b9afc0420e3d83a56eb5c4dc52f6f))


### Chores

* ci build action ([86786bd](https://github.com/runwayml/sdk-node/commit/86786bd820737f4baed65927fffafef3c78d8f72))

## 2.8.2 (2025-08-23)

Full Changelog: [v2.8.1...v2.8.2](https://github.com/runwayml/sdk-node/compare/v2.8.1...v2.8.2)

### Chores

* **deps:** update dependency node-fetch to v2.6.13 ([2dc267e](https://github.com/runwayml/sdk-node/commit/2dc267e1392bd149f625b40e5b1b159dea9cf872))
* **internal:** formatting change ([ab19a7b](https://github.com/runwayml/sdk-node/commit/ab19a7b51d1e58215d211ac826ef13cb6329ce54))
* **internal:** update comment in script ([92a9a82](https://github.com/runwayml/sdk-node/commit/92a9a821073b59ea3d24ba0c03d396d7a57c9b3a))
* update CI script ([2d29401](https://github.com/runwayml/sdk-node/commit/2d29401a59495288bcf1cc0c09124ca82d5d33e6))

## 2.8.1 (2025-08-09)

Full Changelog: [v2.8.0...v2.8.1](https://github.com/runwayml/sdk-node/compare/v2.8.0...v2.8.1)

### Chores

* update @stainless-api/prism-cli to v5.15.0 ([d04ab4d](https://github.com/runwayml/sdk-node/commit/d04ab4da2c72c08cc1561b26acdcc887609a7f55))

## 2.8.0 (2025-08-07)

Full Changelog: [v2.7.0...v2.8.0](https://github.com/runwayml/sdk-node/compare/v2.7.0...v2.8.0)

### Features

* **readme:** Fix for readme example ([821c2ac](https://github.com/runwayml/sdk-node/commit/821c2ac913308db660d2ccae9f331d42f9de8f91))
* **readme:** gen4_turbo ratio ([f637cd6](https://github.com/runwayml/sdk-node/commit/f637cd6839aaf054aa23ea84dcb125144fc79065))


### Chores

* **internal:** move publish config ([be0428c](https://github.com/runwayml/sdk-node/commit/be0428cb967312f488b0012897196b67fe9a49c2))

## 2.7.0 (2025-08-05)

Full Changelog: [v2.6.0...v2.7.0](https://github.com/runwayml/sdk-node/compare/v2.6.0...v2.7.0)

### Features

* **api:** Add gen4_image_turbo model ([b5b89d0](https://github.com/runwayml/sdk-node/commit/b5b89d060a7a537ebe4ad0c8437ef1077d358197))

## 2.6.0 (2025-08-01)

Full Changelog: [v2.5.1...v2.6.0](https://github.com/runwayml/sdk-node/compare/v2.5.1...v2.6.0)

### Features

* **api:** Gen-4 Aleph ([94908de](https://github.com/runwayml/sdk-node/commit/94908de32934cd72cac3d7c3f0eea2f0ab8be14c))

## 2.5.1 (2025-07-30)

Full Changelog: [v2.5.0...v2.5.1](https://github.com/runwayml/sdk-node/compare/v2.5.0...v2.5.1)

### Chores

* **internal:** remove redundant imports config ([8220762](https://github.com/runwayml/sdk-node/commit/82207621f6d1302bb27c6d28239032d1e0b4486b))

## 2.5.0 (2025-07-18)

Full Changelog: [v2.4.2...v2.5.0](https://github.com/runwayml/sdk-node/compare/v2.4.2...v2.5.0)

### Features

* **api:** Act Two, credit usage endpoints ([18ee143](https://github.com/runwayml/sdk-node/commit/18ee143abd8927e3d7013177ab572bcd51761d4c))
* **api:** Awaitability on new resources ([a2a23d6](https://github.com/runwayml/sdk-node/commit/a2a23d66dd07181003af58ec0857bef0b123e8d3))


### Chores

* make some internal functions async ([b9e99f7](https://github.com/runwayml/sdk-node/commit/b9e99f75ee2b6d2df7ea419e39010a048ff276c9))

## 2.4.2 (2025-07-03)

Full Changelog: [v2.4.1...v2.4.2](https://github.com/runwayml/sdk-node/compare/v2.4.1...v2.4.2)

### Bug Fixes

* **client:** don't send `Content-Type` for bodyless methods ([3c7864f](https://github.com/runwayml/sdk-node/commit/3c7864f60ef70ee2905d22234e0c26e85ab5dc29))


### Chores

* mention unit type in timeout docs ([cb3bbfe](https://github.com/runwayml/sdk-node/commit/cb3bbfee497e6deaa3b35d3fe6d4612decb15837))

## 2.4.1 (2025-06-28)

Full Changelog: [v2.4.0...v2.4.1](https://github.com/runwayml/sdk-node/compare/v2.4.0...v2.4.1)

### Bug Fixes

* **ci:** release-doctor — report correct token name ([de3bfe6](https://github.com/runwayml/sdk-node/commit/de3bfe64d95c3debdd5945b1bb12a52fa9fbfe3a))


### Chores

* **ci:** only run for pushes and fork pull requests ([f50556b](https://github.com/runwayml/sdk-node/commit/f50556b82dc0bbc57d8a16724a6400e23e4aafb7))

## 2.4.0 (2025-06-17)

Full Changelog: [v2.3.0...v2.4.0](https://github.com/runwayml/sdk-node/compare/v2.3.0...v2.4.0)

### Features

* **api:** SDK updates, contentModeration for i2v ([2efa44f](https://github.com/runwayml/sdk-node/commit/2efa44f179a0efb48c24189938f8e2a5c192e96d))
* **client:** add support for endpoint-specific base URLs ([86c7ff6](https://github.com/runwayml/sdk-node/commit/86c7ff6b8d5a4ca1d8563e379422a6ff1854a72e))


### Bug Fixes

* publish script — handle NPM errors correctly ([e900012](https://github.com/runwayml/sdk-node/commit/e900012bd796a5a9d6ad736fe2ceef241534e516))


### Chores

* **ci:** enable for pull requests ([95d28a5](https://github.com/runwayml/sdk-node/commit/95d28a5a05c78f32f84f613266c1eff42c3ff730))
* **internal:** make base APIResource abstract ([16c461e](https://github.com/runwayml/sdk-node/commit/16c461e72c656441fd487aad9ab31946c40dab1a))

## 2.3.0 (2025-06-04)

Full Changelog: [v2.2.1...v2.3.0](https://github.com/runwayml/sdk-node/compare/v2.2.1...v2.3.0)

### Features

* **api:** Add video upscale endpoint ([b37f06d](https://github.com/runwayml/sdk-node/commit/b37f06d3f6df4254ccfa4c13e629992434737d3e))

## 2.2.1 (2025-06-04)

Full Changelog: [v2.2.0...v2.2.1](https://github.com/runwayml/sdk-node/compare/v2.2.0...v2.2.1)

### Chores

* **docs:** use top-level-await in example snippets ([263a894](https://github.com/runwayml/sdk-node/commit/263a894e998da45a6b92d3104c24720729dc3111))

## 2.2.0 (2025-05-29)

Full Changelog: [v2.1.1...v2.2.0](https://github.com/runwayml/sdk-node/compare/v2.1.1...v2.2.0)

### Features

* **api:** Add 720p t2i ratios ([3db19cc](https://github.com/runwayml/sdk-node/commit/3db19ccd769b6b56150dad4f0239e2e2edb22066))

## 2.1.1 (2025-05-28)

Full Changelog: [v2.1.0...v2.1.1](https://github.com/runwayml/sdk-node/compare/v2.1.0...v2.1.1)

### Chores

* **docs:** grammar improvements ([a51fc21](https://github.com/runwayml/sdk-node/commit/a51fc219b205a70bb88ca39a819336e353dbc896))
* improve publish-npm script --latest tag logic ([fdb4d2f](https://github.com/runwayml/sdk-node/commit/fdb4d2fdc9d79fbd3c5a7a831635a16a7ed5d111))

## 2.1.0 (2025-05-16)

Full Changelog: [v2.0.3...v2.1.0](https://github.com/runwayml/sdk-node/compare/v2.0.3...v2.1.0)

### Features

* **api:** Gen-4 Image (text-to-image) support ([348a4c9](https://github.com/runwayml/sdk-node/commit/348a4c902980531f4cf45a744f0567a0cd0aefb1))

## 2.0.3 (2025-05-07)

Full Changelog: [v2.0.2...v2.0.3](https://github.com/runwayml/sdk-node/compare/v2.0.2...v2.0.3)

### Chores

* **ci:** bump node version for release workflows ([f024169](https://github.com/runwayml/sdk-node/commit/f024169eca8faaddf3d0f39f8a99a6faeff2792f))


### Documentation

* **readme:** fix typo ([84ba1ba](https://github.com/runwayml/sdk-node/commit/84ba1ba3611532d5b9f6a1f40f49855094566745))

## 2.0.2 (2025-04-30)

Full Changelog: [v2.0.1...v2.0.2](https://github.com/runwayml/sdk-node/compare/v2.0.1...v2.0.2)

### Bug Fixes

* **api:** Fix for parameters with missing descriptions ([8f627e5](https://github.com/runwayml/sdk-node/commit/8f627e50988b5476f225214edd490cf63517a004))
* **api:** Make `ratio` a required parameter for i2v ([fd6196e](https://github.com/runwayml/sdk-node/commit/fd6196e407231faeaec3a2bcaefe3d493ca1800b))


### Chores

* **ci:** add timeout thresholds for CI jobs ([c0f4e1f](https://github.com/runwayml/sdk-node/commit/c0f4e1f591bd5fbdb82f6d08ff7963e84864b9b6))
* **ci:** only use depot for staging repos ([028ff22](https://github.com/runwayml/sdk-node/commit/028ff22bc0fe9f323edac6cbc4a3c3a9f5ca1817))
* **internal:** codegen related update ([6bf11ee](https://github.com/runwayml/sdk-node/commit/6bf11ee3f3131c45b1c064cced0e65884f699f52))

## 2.0.1 (2025-04-15)

Full Changelog: [v2.0.0...v2.0.1](https://github.com/runwayml/sdk-node/compare/v2.0.0...v2.0.1)

### Chores

* **client:** minor internal fixes ([cc5ac03](https://github.com/runwayml/sdk-node/commit/cc5ac0364a3df8c6a3c802c2376d783325706c82))
* **internal:** reduce CI branch coverage ([68e1ec0](https://github.com/runwayml/sdk-node/commit/68e1ec0887803b27e1d8d0877e6b704a2ec808d7))
* **internal:** upload builds and expand CI branch coverage ([d9c6c72](https://github.com/runwayml/sdk-node/commit/d9c6c723a6c33502fbf8b7ed7d08530bcd674a46))

## 2.0.0 (2025-04-09)

Full Changelog: [v1.5.6...v2.0.0](https://github.com/runwayml/sdk-node/compare/v1.5.6...v2.0.0)

### Features

* **api:** Update with gen4_turbo, org endpoint ([#96](https://github.com/runwayml/sdk-node/issues/96)) ([c184086](https://github.com/runwayml/sdk-node/commit/c1840866c3f0ccd2283e61a1747fadc5ad001ba7))

## 1.5.6 (2025-04-06)

Full Changelog: [v1.5.5...v1.5.6](https://github.com/runwayml/sdk-node/compare/v1.5.5...v1.5.6)

### Bug Fixes

* **mcp:** remove unused tools.ts ([#92](https://github.com/runwayml/sdk-node/issues/92)) ([05646a7](https://github.com/runwayml/sdk-node/commit/05646a787db7506d68d4162c1d650ecc77446b1d))

## 1.5.5 (2025-04-04)

Full Changelog: [v1.5.4...v1.5.5](https://github.com/runwayml/sdk-node/compare/v1.5.4...v1.5.5)

### Bug Fixes

* **api:** improve type resolution when importing as a package ([#89](https://github.com/runwayml/sdk-node/issues/89)) ([c69252b](https://github.com/runwayml/sdk-node/commit/c69252bc473f18aa4bda2ebb0eea5747d31bd18d))

## 1.5.4 (2025-04-03)

Full Changelog: [v1.5.3...v1.5.4](https://github.com/runwayml/sdk-node/compare/v1.5.3...v1.5.4)

### Bug Fixes

* **client:** send `X-Stainless-Timeout` in seconds ([#85](https://github.com/runwayml/sdk-node/issues/85)) ([42484aa](https://github.com/runwayml/sdk-node/commit/42484aa3a48a382a13cf51ccd24a9a2ca63e88fb))


### Chores

* **internal:** add aliases for Record and Array ([#87](https://github.com/runwayml/sdk-node/issues/87)) ([14c8595](https://github.com/runwayml/sdk-node/commit/14c859547b22eeb606dadede532e87d450a2ca21))

## 1.5.3 (2025-03-28)

Full Changelog: [v1.5.2...v1.5.3](https://github.com/runwayml/sdk-node/compare/v1.5.2...v1.5.3)

### Bug Fixes

* **internal:** work around https://github.com/vercel/next.js/issues/76881 ([#82](https://github.com/runwayml/sdk-node/issues/82)) ([38f39c7](https://github.com/runwayml/sdk-node/commit/38f39c7633e8b6f30c20bcee0df71877d11866b8))

## 1.5.2 (2025-03-22)

Full Changelog: [v1.5.1...v1.5.2](https://github.com/runwayml/sdk-node/compare/v1.5.1...v1.5.2)

### Bug Fixes

* avoid type error in certain environments ([#79](https://github.com/runwayml/sdk-node/issues/79)) ([9e23fb8](https://github.com/runwayml/sdk-node/commit/9e23fb8b271f2629a9651a9acd0271415a9f5908))

## 1.5.1 (2025-03-20)

Full Changelog: [v1.5.0...v1.5.1](https://github.com/runwayml/sdk-node/compare/v1.5.0...v1.5.1)

### Chores

* **exports:** cleaner resource index imports ([#76](https://github.com/runwayml/sdk-node/issues/76)) ([2f90f68](https://github.com/runwayml/sdk-node/commit/2f90f686b2e47e3be26f5f86998a4666c06480af))
* **exports:** stop using path fallbacks ([#77](https://github.com/runwayml/sdk-node/issues/77)) ([9518cca](https://github.com/runwayml/sdk-node/commit/9518cca7335f4ef03a0046fe571242ccc13dd8b2))
* **internal:** remove extra empty newlines ([#74](https://github.com/runwayml/sdk-node/issues/74)) ([aacde98](https://github.com/runwayml/sdk-node/commit/aacde98617e57d8c22d3ddaba21e27435eab0e33))

## 1.5.0 (2025-03-11)

Full Changelog: [v1.4.8...v1.5.0](https://github.com/runwayml/sdk-node/compare/v1.4.8...v1.5.0)

### Features

* add SKIP_BREW env var to ./scripts/bootstrap ([#70](https://github.com/runwayml/sdk-node/issues/70)) ([1b62702](https://github.com/runwayml/sdk-node/commit/1b62702bb1f0c2ae2254b50084a76cb99995b633))
* **client:** accept RFC6838 JSON content types ([#72](https://github.com/runwayml/sdk-node/issues/72)) ([9ffc33f](https://github.com/runwayml/sdk-node/commit/9ffc33f66de7b3f8d4cef97b2d38626b0f949c5d))

## 1.4.8 (2025-03-04)

Full Changelog: [v1.4.7...v1.4.8](https://github.com/runwayml/sdk-node/compare/v1.4.7...v1.4.8)

### Chores

* **internal:** codegen related update ([#67](https://github.com/runwayml/sdk-node/issues/67)) ([e247b5b](https://github.com/runwayml/sdk-node/commit/e247b5b4369b051353505d939fd3fccd8b93a98f))

## 1.4.7 (2025-01-02)

Full Changelog: [v1.4.6...v1.4.7](https://github.com/runwayml/sdk-node/compare/v1.4.6...v1.4.7)

### Chores

* **internal:** codegen related update ([#61](https://github.com/runwayml/sdk-node/issues/61)) ([25349bf](https://github.com/runwayml/sdk-node/commit/25349bf6949ab81b6d44320d96e2fdfa7374c185))
* **internal:** codegen related update ([#63](https://github.com/runwayml/sdk-node/issues/63)) ([07fa1dd](https://github.com/runwayml/sdk-node/commit/07fa1dd8b16348bbad8c7e81027d7a06c5ac16fc))

## 1.4.6 (2024-12-20)

Full Changelog: [v1.4.5...v1.4.6](https://github.com/runwayml/sdk-node/compare/v1.4.5...v1.4.6)

### Bug Fixes

* **client:** normalize method ([#57](https://github.com/runwayml/sdk-node/issues/57)) ([b34ecbb](https://github.com/runwayml/sdk-node/commit/b34ecbb8490f73b869d87ba732ac9d40f7efd303))

## 1.4.5 (2024-12-18)

Full Changelog: [v1.4.4...v1.4.5](https://github.com/runwayml/sdk-node/compare/v1.4.4...v1.4.5)

### Chores

* **internal:** fix some typos ([#54](https://github.com/runwayml/sdk-node/issues/54)) ([5689a88](https://github.com/runwayml/sdk-node/commit/5689a88463814bfc31905510b7dd209224273e18))

## 1.4.4 (2024-12-12)

Full Changelog: [v1.4.3...v1.4.4](https://github.com/runwayml/sdk-node/compare/v1.4.3...v1.4.4)

### Chores

* **internal:** update isAbsoluteURL ([#51](https://github.com/runwayml/sdk-node/issues/51)) ([4aa8cb7](https://github.com/runwayml/sdk-node/commit/4aa8cb7f486114e147da258cc65fc951660244a9))

## 1.4.3 (2024-12-11)

Full Changelog: [v1.4.2...v1.4.3](https://github.com/runwayml/sdk-node/compare/v1.4.2...v1.4.3)

### Chores

* **internal:** codegen related update ([#48](https://github.com/runwayml/sdk-node/issues/48)) ([8db7791](https://github.com/runwayml/sdk-node/commit/8db77912a142373320b0ba16f14442b04da89ee4))

## 1.4.2 (2024-12-10)

Full Changelog: [v1.4.1...v1.4.2](https://github.com/runwayml/sdk-node/compare/v1.4.1...v1.4.2)

### Chores

* **internal:** remove unnecessary getRequestClient function ([#44](https://github.com/runwayml/sdk-node/issues/44)) ([40981f1](https://github.com/runwayml/sdk-node/commit/40981f1fc6afde6f3d9de094540e42f6222d2fdc))

## 1.4.1 (2024-12-05)

Full Changelog: [v1.4.0...v1.4.1](https://github.com/runwayml/sdk-node/compare/v1.4.0...v1.4.1)

### Build System

* **deps:** bump cross-spawn from 7.0.3 to 7.0.6 ([65802b5](https://github.com/runwayml/sdk-node/commit/65802b54041b6cd351c4b28785c22bb542c0f4ae))

## 1.4.0 (2024-11-28)

Full Changelog: [v1.3.0...v1.4.0](https://github.com/runwayml/sdk-node/compare/v1.3.0...v1.4.0)

### Features

* **internal:** make git install file structure match npm ([#38](https://github.com/runwayml/sdk-node/issues/38)) ([d784a50](https://github.com/runwayml/sdk-node/commit/d784a500723af1278295edcdcfcc1396f1ff4d56))


### Chores

* rebuild project due to codegen change ([#33](https://github.com/runwayml/sdk-node/issues/33)) ([f72b350](https://github.com/runwayml/sdk-node/commit/f72b350bd214fa3e2dc50a35882279497b0c1540))
* rebuild project due to codegen change ([#35](https://github.com/runwayml/sdk-node/issues/35)) ([dba4d69](https://github.com/runwayml/sdk-node/commit/dba4d69941e7a075b91fb3f860b3e44710683025))
* remove redundant word in comment ([#37](https://github.com/runwayml/sdk-node/issues/37)) ([b84a2b2](https://github.com/runwayml/sdk-node/commit/b84a2b22fd6a6ee966d909e6038cbc689b131314))


### Documentation

* remove suggestion to use `npm` call out ([#36](https://github.com/runwayml/sdk-node/issues/36)) ([316e011](https://github.com/runwayml/sdk-node/commit/316e0116da78bef877be5ba6525d29b645fe252d))

## 1.3.0 (2024-11-06)

Full Changelog: [v1.2.0...v1.3.0](https://github.com/runwayml/sdk-node/compare/v1.2.0...v1.3.0)

### Features

* **api:** API version 2024-11-06 ([#29](https://github.com/runwayml/sdk-node/issues/29)) ([2f91b22](https://github.com/runwayml/sdk-node/commit/2f91b221833ef12e3c8d2f2e4fc3a0acd73a26d4))
* **api:** Set latest default API version ([#31](https://github.com/runwayml/sdk-node/issues/31)) ([1438a26](https://github.com/runwayml/sdk-node/commit/1438a2674207c3ee008c054dadb039b7ba90ef79))

## 1.2.0 (2024-10-04)

Full Changelog: [v1.1.0...v1.2.0](https://github.com/runwayml/sdk-node/compare/v1.1.0...v1.2.0)

### Features

* **api:** update via SDK Studio ([#18](https://github.com/runwayml/sdk-node/issues/18)) ([5840075](https://github.com/runwayml/sdk-node/commit/5840075e4df7553a26599cdbf16b4c978194a14d))


### Chores

* **internal:** codegen related update ([#20](https://github.com/runwayml/sdk-node/issues/20)) ([a16d214](https://github.com/runwayml/sdk-node/commit/a16d2145326760698ecbeff0d2141c0089690c00))
* **internal:** codegen related update ([#21](https://github.com/runwayml/sdk-node/issues/21)) ([57084bb](https://github.com/runwayml/sdk-node/commit/57084bbb65f445e06ca31155a1909dd6d3004f69))

## 1.1.0 (2024-09-19)

Full Changelog: [v1.0.0...v1.1.0](https://github.com/runwayml/sdk-node/compare/v1.0.0...v1.1.0)

### Features

* **client:** send retry count header ([#15](https://github.com/runwayml/sdk-node/issues/15)) ([8df09cf](https://github.com/runwayml/sdk-node/commit/8df09cf94702396eee729fdf28c0da0bea86de57))

## 1.0.0 (2024-09-19)

### Features

* **api:** launch initial SDK
