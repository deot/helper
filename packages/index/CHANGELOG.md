# @deot/helper ChangeLog

## v1.2.1

_2026-12-30_

### Bugfixes

- fix(utils): keep calls queued inside debounce and throttle callbacks ([0db334a](https://github.com/deot/helper/commit/0db334aafcce2393faa50ed77b291f237f2f8caf))

## v1.2.0

_2026-12-21_

### Bugfixes

- fix(cache): fix edge-case bugs in cookie, storage and indexed-db ([9560668](https://github.com/deot/helper/commit/9560668df87df611ee9cdeb6993eb6b102039d01))
- fix(utils): drop stale exports map pointing to missing cjs build ([a2b9ee0](https://github.com/deot/helper/commit/a2b9ee0580374cfc69020db33ce771f524c3c53d))
- fix(utils): fix edge-case bugs and improve typings ([24c388c](https://github.com/deot/helper/commit/24c388ca9c9220f5015f66579aaccbcad3391e85))
- fix(device): fix ssr crash and improve ua detection ([23d89a1](https://github.com/deot/helper/commit/23d89a17a40807d0f4be5ae0707ebbe95a661dee))
- fix(dom): fix edge-case bugs and loosen element types ([baf51f1](https://github.com/deot/helper/commit/baf51f196ef9591a6713b2c76bb5aab3477e151b))
- fix(emitter): fix skipped callbacks, once unbinding and prototype key collisions ([bff65ce](https://github.com/deot/helper/commit/bff65cee269e45b2ae10f01bb854d2b8eb497f25))
- fix(load): fix stale caches and failure handling, add attrs and image retry ([5881289](https://github.com/deot/helper/commit/5881289908ea6c31b458161af9d5ccd2aadccbf2))
- fix(resize): share state per element, dedupe listeners and isolate errors ([8841638](https://github.com/deot/helper/commit/8841638854b824032689f1dd22a766c233d6fa93))
- fix(route): unify query splitting of get and parse, fix edge-case bugs ([5a13305](https://github.com/deot/helper/commit/5a133054f66854b5c961a0b8a3c4bc65010ab8de))
- fix(shared): use setTimeout return type so dts build succeeds ([d3296e1](https://github.com/deot/helper/commit/d3296e125920adc05edf01a0d4188dd46a4b33ad))
- fix(unicode): keep the leading BOM, detect zlib by header rule and fall back to legacy ([0bf24d1](https://github.com/deot/helper/commit/0bf24d1b862852098bc8bbb4db9d571bcc2a3d04))
- fix(validator): combine built-in checks, unify sync and async results, fix regexps ([251cd68](https://github.com/deot/helper/commit/251cd682dc724113b014b9bef0e61e35703ee41e))
- fix(wheel): drop normalize-wheel, hold the parent only within a gesture, isolate listeners, add decay ([3f863c4](https://github.com/deot/helper/commit/3f863c4b11fd64cc0b5ea86b0448112e05cea676))

### Features

- feat: re-export CancelError and isCancelError, mark side-effect free ([545e2d3](https://github.com/deot/helper/commit/545e2d37c25fc4a3a8dcff1b65193b643798fd9b))
- feat(is): add type guards and new predicates, widen nil and blob ([ed213fb](https://github.com/deot/helper/commit/ed213fbd13d115eb2bfaaea190b04c1358955c45))

### Updates

- refactor(fp): move task classes to scheduler and fix bugs ([5a952a0](https://github.com/deot/helper/commit/5a952a0afae7ba197d7d64c4948c439128b7e6c3))
- refactor(scheduler): take over task classes from fp and fix bugs ([585163e](https://github.com/deot/helper/commit/585163e699741a76a9ba12ab11e47cfa21c71ca6))

## v1.1.24

_2026-11-03_

### Features

- feat(wheel): add touch option to skip touch simulation for native scrolling ([7bc65a1](https://github.com/deot/helper/commit/7bc65a105c43b2d331ad638f7c1165e831350247))

## v1.1.23

_2026-10-31_

### Features

- feat(dom): support horizontal scrolling in scrollIntoView via axis option ([fdd4562](https://github.com/deot/helper/commit/fdd45625baa02f793ff7faba44a10b443eab0364))

## v1.1.22

_2026-10-14_

### Features

- feat(dom): support cancelling scrollIntoView via signal and on re-call for the same element ([696b78d](https://github.com/deot/helper/commit/696b78d88bfa49c840a3fdeefcecc5e3a45ff0ce))

## v1.1.21

_2026-10-07_

### Bugfixes

- fix(resize): observe with one ResizeObserver per listener in shared mode ([b782ffd](https://github.com/deot/helper/commit/b782ffdfe339e1360bccf90c171462555075132f))

### Features

- feat(resize): add Resize.disconnect to remove a shared listener from all its elements ([ad49cc4](https://github.com/deot/helper/commit/ad49cc4cc35c6f9ef858e0c755ecd7ccd5b5d40e))

## v1.1.20

_2026-10-07_

### Bugfixes

- fix(resize): listen again after off() removed every listener ([6c0e1b5](https://github.com/deot/helper/commit/6c0e1b53f7521756398eed62a5a60024971c0d8b))

### Features

- feat(resize): add the shared option to observe many elements with one ResizeObserver ([26fd4c5](https://github.com/deot/helper/commit/26fd4c56c487dd3f67c90fef99ae186f32c80bd9))

## v1.1.19

_2026-09-25_

### Bugfixes

- fix(resize,wheel): ignore unregistered listeners in off ([25e631a](https://github.com/deot/helper/commit/25e631aba663cdbaa2781dfb6a6635a6290dab5e))

## v1.1.18

_2026-09-24_

### Bugfixes

- fix(utils): flattenJSONParse, preserve digit exponent strings ([f701204](https://github.com/deot/helper/commit/f7012047b0eaa58b3b32f9d79ddcccc70601260c))
- fix(fp): ensure parallel tasks are removed after rejection ([cf6b715](https://github.com/deot/helper/commit/cf6b7152ff78da94dddd63d29d7cb0f50e93fbb3))
- fix(wheel): listen to the standard wheel event instead of DOMMouseScroll in Firefox ([92ea628](https://github.com/deot/helper/commit/92ea628f353354cb1537f1a4b4d648da74424c82))
- fix(wheel): correct shouldWheelX boundary check and wheel angle ([c7629c2](https://github.com/deot/helper/commit/c7629c22ef3cf506bc91db6a158df471cb89efe6))

### Features

- feat(utils): `raf` -> `rAF`, `ric` -> `rIC` ([ca66c01](https://github.com/deot/helper/commit/ca66c015cf6c6598c05d71833d85790892fd84a6))

## v1.1.17

_2026-04-07_

### Bugfixes

- fix(utils): flatten-json-parse, add exit hook ([298f9e2](https://github.com/deot/helper/commit/298f9e25b8e1b8973e3fea16db3dc378a1a7de95))
- fix(dom): overflow-* has default value ([6f9ba31](https://github.com/deot/helper/commit/6f9ba31372d663c57c1eca87f2aff9e8f7d56183))

## v1.1.16

_2026-03-05_

### Features

- feat(cache): Storage, allow mutiple versions cache ([b4dd6e6](https://github.com/deot/helper/commit/b4dd6e65e28e58453fc6746984efad8f6570ec11))
- feat(utils): add `ric` & `cic` ([157d794](https://github.com/deot/helper/commit/157d794a9b52c262dcbd911917203af2cefa600c))

## v1.1.15

_2026-03-02_

### Features

- feat(utils): add `caf` ([87ad51e](https://github.com/deot/helper/commit/87ad51e097fb1d733f28aa40cdbeb93c7c87c423))

## v1.1.14

_2025-10-08_

### Features

- feat(utils): flatten, custom exit function ([807c11d](https://github.com/deot/helper/commit/807c11ddd0c4b39cc505033f3d5ddabb9c3c41ac))
- feat(dom): `isScroll` -> `isScroller` & className supported ([6a7477a](https://github.com/deot/helper/commit/6a7477a79357661a60cf365d207fe21b2dbbf041))

## v1.1.13

_2025-07-11_

### Updates

- chore(wheel): force-publish `1.1.5` -> `1.1.6`

## v1.1.12

_2025-07-11_

### Updates

- chore(wheel): normalize-wheel -> normalize-wheel-es ([ddb6dbb](https://github.com/deot/helper/commit/ddb6dbb1c3b416ce49117e229d1637f4cb5a6cb0))

## v1.1.11

_2025-04-08_

### Bugfixes

- fix(fp): divide lose precision ([d611100](https://github.com/deot/helper/commit/d611100d492930bbe4cba2483afe1f85dbb5d271))

## v1.1.10

_2025-03-28_

### Bugfixes

- fix(fp): memoize multi-argument ([f472f09](https://github.com/deot/helper/commit/f472f0920c8855823d1e6504388f34914118f298))

### Updates

- chore(cache,fp,unicode): deps updated ([3c1567c](https://github.com/deot/helper/commit/3c1567ca60eaa19e78e52e52945d75eeb6b7c2a0))

## v1.1.9

_2025-02-13_

### Bugfixes

- fix(wheel): boundary value contrast error ([00df8b5](https://github.com/deot/helper/commit/00df8b5da36ada0832fc4f18a65f38fcaf391b54))

### Features

- feat(wheel): native behavior when nested ([225a0f4](https://github.com/deot/helper/commit/225a0f41356b42700eae10fa4c0492e14080417f))

## v1.1.8

_2025-01-10_

### Bugfixes

- fix(route):  parse `url` failed ([93b589f](https://github.com/deot/helper/commit/93b589f49d787b888c9b735da4f84e549f596092))

### Features

- feat(validator): original for validate ([f25a58d](https://github.com/deot/helper/commit/f25a58d71af3179616106682bee03d909e243822))

## v1.1.7

_2024-06-28_

### Bugfixes

- fix(cache): catch need the exception value(mp-alipay) ([4e4398a](https://github.com/deot/helper/commit/4e4398a98200f818c44c866d740a7df43c7120e4))

## v1.1.6

_2024-06-27_

### Bugfixes

- fix(cache,scheduler,utils): catch need the exception value(mp-alipay) ([6611477](https://github.com/deot/helper/commit/661147703e8f19acb22928b5272b9cabe2af3eed))

## v1.1.5

_2023-12-21_

### Bugfixes

- fix(scheduler): allow micro task before `await scheduler` ([0133e47](https://github.com/deot/helper/commit/0133e4717576c708d773a3f170477222abbdf881))

### Features

- feat(scheduler): `scheduler` -> `interrupter` ([8cee40e](https://github.com/deot/helper/commit/8cee40e634c92334ac209558fe9e0b146c39ef9b))

## v1.1.4

_2023-12-18_

### Features

- feat(scheduler): initial commit ([c572d8e](https://github.com/deot/helper/commit/c572d8e24340302ffe3ed4683062119cfe94ffe5))

## v1.1.3

_2023-11-22_

### Updates

- chore(wheel): force-publish `1.1.1` -> `1.1.3`

## v1.1.2

_2023-11-16_

### Features

- feat(utils): add `toPromise` ([b25c820](https://github.com/deot/helper/commit/b25c820250f686798dde2c0c1f1cd34b0acf61a8))
- feat(validator): `InternalRule` -> `ValidatorRule` ([70e1e00](https://github.com/deot/helper/commit/70e1e0090099c95a840f595556db15b60893b7c4))
- feat(validator): allow `validate` return string type as a error ([0520782](https://github.com/deot/helper/commit/052078269e0f7139bcfdf1b1f37b1f77ca10fda9))

## v1.1.1

_2023-08-25_

### Updates

- chore(wheel): force-publish `1.1.0` -> `1.1.1`

## v1.1.0

_2023-08-24_

### Updates

- chore(wheel): force-publish `1.0.1` -> `1.1.0`

## v1.0.3

_2023-08-21_

### Features

- feat(utils): add `genterateString` ([5341a3e](https://github.com/deot/helper/commit/5341a3e04d87258d062ac4b6b931b54e4a4629a1))
- feat(is): add `typedArray` ([9327863](https://github.com/deot/helper/commit/93278638c56545d62a645ffb8f270ae5d3a8a3c3))

## v1.0.2

_2023-08-17_

### Bugfixes

- fix(utils): type namespace adjust ([e063492](https://github.com/deot/helper/commit/e063492e529f95516661cc58cea8c5733fa6e972))
- fix(shared): incorrect build & relation build by `@deot/dev@2.3.3` ([59cd683](https://github.com/deot/helper/commit/59cd683d73630d99ef8a96ba2f843769c0eafa1d))

### Features

- feat: `@deot/helper-is` exposed ([f2f89f8](https://github.com/deot/helper/commit/f2f89f8e516194a505ec6a404702f6c32a5e945f))
- feat(utils): `flattenDecodeURIComponent` ->  `flatten` ([3ae2955](https://github.com/deot/helper/commit/3ae29553e06a0309c227075551543dd3179173a7))
- feat(utils): remove `isObj` method ([57f8ce2](https://github.com/deot/helper/commit/57f8ce2b36878a22cfecba67a57df4d752b04bd2))
- feat(is): coverage & completion ([b57e914](https://github.com/deot/helper/commit/b57e91404072fc0b8eb91e004cd579f582ebe571))

## v1.0.1

_2023-07-13_

### Features

- feat(cache): [indexed-db] batch operate ([2726e3f](https://github.com/deot/helper/commit/2726e3f679e9c572b73fc8c4fddf189b1ff478df))
- feat(cache): coverage & completion ([86c4e5c](https://github.com/deot/helper/commit/86c4e5c5f93c8b06bda02d897c91cbfb23597e39))
- feat(utils): coverage & completion ([ae8c48b](https://github.com/deot/helper/commit/ae8c48b85e994e7dccc7f5d132b4bd57792f546c))
- feat(device): coverage & completion ([86662c5](https://github.com/deot/helper/commit/86662c577eb47595a919c1c6acb47b60bba55ef0))
- feat(dom): coverage & completion ([78ce1ce](https://github.com/deot/helper/commit/78ce1ce1b7a47dc436688d4e167e666cb70d435a))
- feat(emitter): coverage & completion ([91951c3](https://github.com/deot/helper/commit/91951c379dad6939f7520b02717ed1441f28bd9d))
- feat(fp): [pipeline] add, subtract, divide, multiply ([1ba8c2c](https://github.com/deot/helper/commit/1ba8c2c76c6dde7c83578664e264080c7255ae8a))
- feat(fp): coverage & completion ([0045e2c](https://github.com/deot/helper/commit/0045e2caf681fffb442daf0be886c1c41d9ded55))
- feat(load): coverage & completion ([c98647d](https://github.com/deot/helper/commit/c98647de41e3b1fe2531551bee74337c3225aa79))
- feat(resize): coverage & completion ([2395815](https://github.com/deot/helper/commit/2395815d9b8d2a0ffc9f41bece2dfa38c5a07759))
- feat(route): coverage & completion ([f85229e](https://github.com/deot/helper/commit/f85229efcd2be82eac39df4f49f5808c0f251cb1))
- feat(shared): coverage & completion ([ca2c217](https://github.com/deot/helper/commit/ca2c217c2a70490b131d98a242200f40e79671fc))
- feat(unicode): coverage & completion ([90f8fa6](https://github.com/deot/helper/commit/90f8fa6fe993ed06848c03f74588a330f7b013b2))
- feat(validator): coverage & completion ([421e85c](https://github.com/deot/helper/commit/421e85cb98332173120e2c0e04428d0a1756a83e))
- feat(wheel): coverage & completion ([d123521](https://github.com/deot/helper/commit/d1235210d5c44d99ae09bc1e3cfa598b5a262e1a))

### Updates

- style(resize): only `__rz__` expose on `el` ([624d101](https://github.com/deot/helper/commit/624d10154237d6f2e28ee87a8186002f30d9e9c3))
