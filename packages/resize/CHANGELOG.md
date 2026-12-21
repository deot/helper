# @deot/helper-resize ChangeLog

## v1.2.0

_2026-12-21_

### Bugfixes

- fix: share state per element, dedupe listeners and isolate errors ([8841638](https://github.com/deot/helper/commit/8841638854b824032689f1dd22a766c233d6fa93))

## v1.1.6

_2026-10-07_

### Bugfixes

- fix: observe with one ResizeObserver per listener in shared mode ([b782ffd](https://github.com/deot/helper/commit/b782ffdfe339e1360bccf90c171462555075132f))

### Features

- feat: add Resize.disconnect to remove a shared listener from all its elements ([ad49cc4](https://github.com/deot/helper/commit/ad49cc4cc35c6f9ef858e0c755ecd7ccd5b5d40e))

## v1.1.5

_2026-10-07_

### Bugfixes

- fix: listen again after off() removed every listener ([6c0e1b5](https://github.com/deot/helper/commit/6c0e1b53f7521756398eed62a5a60024971c0d8b))

### Features

- feat: add the shared option to observe many elements with one ResizeObserver ([26fd4c5](https://github.com/deot/helper/commit/26fd4c56c487dd3f67c90fef99ae186f32c80bd9))

## v1.1.4

_2026-09-25_

### Bugfixes

- fix: ignore unregistered listeners in off ([25e631a](https://github.com/deot/helper/commit/25e631aba663cdbaa2781dfb6a6635a6290dab5e))

## v1.1.3

_2023-11-22_

### Force Update Package

- `1.1.1` -> `1.1.3`

## v1.1.1

_2023-08-25_

### Force Update Package

- `1.1.0` -> `1.1.1`

## v1.1.0

_2023-08-24_

### Force Update Package

- `1.0.1` -> `1.1.0`

## v1.0.1

_2023-07-13_

### Features

- feat: coverage & completion ([2395815](https://github.com/deot/helper/commit/2395815d9b8d2a0ffc9f41bece2dfa38c5a07759))

### Updates

- style: only `__rz__` expose on `el` ([624d101](https://github.com/deot/helper/commit/624d10154237d6f2e28ee87a8186002f30d9e9c3))
