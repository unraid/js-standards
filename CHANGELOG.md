# Changelog

## [3.1.1](https://github.com/unraid/js-standards/compare/js-standards-v3.1.0...js-standards-v3.1.1) (2026-12-25)


### Bug Fixes

* **eslint:** stop eslint --fix from deleting flagged comments ([be1be5a](https://github.com/unraid/js-standards/commit/be1be5a01adba6e9dddee1c542a038cb90a05943))
* **eslint:** stop ignoring source folders named runtime or public ([be1be5a](https://github.com/unraid/js-standards/commit/be1be5a01adba6e9dddee1c542a038cb90a05943))

## [3.1.0](https://github.com/unraid/js-standards/compare/js-standards-v3.0.0...js-standards-v3.1.0) (2026-12-24)


### Features

* **eslint:** add an opt-in Phoenix LiveView preset ([#64](https://github.com/unraid/js-standards/issues/64)) ([84d2f7f](https://github.com/unraid/js-standards/commit/84d2f7f25c1c86386cfd103b9e661005c42edc89))

## [3.0.0](https://github.com/unraid/js-standards/compare/js-standards-v2.1.0...js-standards-v3.0.0) (2026-09-09)


### ⚠ BREAKING CHANGES

* ordinary JavaScript and TypeScript module filenames must use camelCase. JSX and TSX also accept PascalCase components; Vue and Nuxt route filenames retain framework conventions. Public package exports remain unchanged.

### Features

* enforce camelCase browser module filenames ([#57](https://github.com/unraid/js-standards/issues/57)) ([8d66b2d](https://github.com/unraid/js-standards/commit/8d66b2dfeaa7d6ff7d8f7687bef4bffd6e3569c6))

## [2.1.0](https://github.com/unraid/js-standards/compare/js-standards-v2.0.0...js-standards-v2.1.0) (2026-08-18)


### Features

* **eslint:** add stable Playwright action locator rule ([#44](https://github.com/unraid/js-standards/issues/44)) ([8db29de](https://github.com/unraid/js-standards/commit/8db29def2a0758003c5670823643849a3cb0f015))


### Bug Fixes

* **eslint:** drop the rule that demands a banned non-null assertion ([#51](https://github.com/unraid/js-standards/issues/51)) ([cbfecaa](https://github.com/unraid/js-standards/commit/cbfecaa23d755f529fdf7c04d330e05887057023))
* **eslint:** preserve TypeScript core-rule replacements ([#43](https://github.com/unraid/js-standards/issues/43)) ([2384141](https://github.com/unraid/js-standards/commit/2384141dfb22e14050e6b90653fff9fe8c277f26))


### Chores

* **deps-dev:** bump @nuxt/eslint-config from 1.16.0 to 1.17.0 ([#48](https://github.com/unraid/js-standards/issues/48)) ([88d41c0](https://github.com/unraid/js-standards/commit/88d41c0ad21cab44d2ad367c72722924d5190617))
* **deps-dev:** bump eslint from 10.8.0 to 10.8.1 ([#50](https://github.com/unraid/js-standards/issues/50)) ([ac97c94](https://github.com/unraid/js-standards/commit/ac97c9499551c2a8a92c8ff41e49e381c8e7887a))
* **deps:** bump @eslint-react/eslint-plugin from 5.18.1 to 5.18.6 ([#47](https://github.com/unraid/js-standards/issues/47)) ([26be86b](https://github.com/unraid/js-standards/commit/26be86bff1202177406a4032e672bfa54999eac8))
* **deps:** bump eslint-plugin-unicorn from 72.0.0 to 73.0.0 ([#46](https://github.com/unraid/js-standards/issues/46)) ([e49fad5](https://github.com/unraid/js-standards/commit/e49fad5829e0ab7ecb09ba733b7f68cbc031245f))
* **deps:** bump the lint-toolchain group with 4 updates ([#53](https://github.com/unraid/js-standards/issues/53)) ([2a84bd2](https://github.com/unraid/js-standards/commit/2a84bd223947c6aa2793a8afce960f7513fbe3d3))
* **deps:** bundle routine dependency updates into one pull request ([#52](https://github.com/unraid/js-standards/issues/52)) ([dea7a6f](https://github.com/unraid/js-standards/commit/dea7a6ff94d57a484ec66679b9e04cd4c199ef38))

## [2.0.0](https://github.com/unraid/js-standards/compare/js-standards-v1.6.0...js-standards-v2.0.0) (2026-08-05)


### ⚠ BREAKING CHANGES

* make Oxlint-first lint workflow default ([#41](https://github.com/unraid/js-standards/issues/41))

### Features

* make Oxlint-first lint workflow default ([#41](https://github.com/unraid/js-standards/issues/41)) ([88877b3](https://github.com/unraid/js-standards/commit/88877b386c3c8debc2c5400d28ae0ea43823fef7))


### Chores

* **deps:** bump @eslint-react/eslint-plugin from 5.18.0 to 5.18.1 ([#40](https://github.com/unraid/js-standards/issues/40)) ([1288043](https://github.com/unraid/js-standards/commit/12880432ea33115412e48ccfc22ea590c171a088))

## [1.6.0](https://github.com/unraid/js-standards/compare/js-standards-v1.5.2...js-standards-v1.6.0) (2026-08-04)


### Features

* **eslint:** add a Playwright concern covering specs and their config ([#38](https://github.com/unraid/js-standards/issues/38)) ([a999323](https://github.com/unraid/js-standards/commit/a99932326039adb122fc3fa206eb40c829c32c5c))

## [1.5.2](https://github.com/unraid/js-standards/compare/js-standards-v1.5.1...js-standards-v1.5.2) (2026-08-03)


### Bug Fixes

* **eslint:** stop prefer-global-this making the browser framing check unspellable ([#36](https://github.com/unraid/js-standards/issues/36)) ([87d747d](https://github.com/unraid/js-standards/commit/87d747d1c9be1a071e00413a0d37e19c3a6b836e))

## [1.5.1](https://github.com/unraid/js-standards/compare/js-standards-v1.5.0...js-standards-v1.5.1) (2026-07-31)


### Chores

* **deps-dev:** bump stylelint from 17.14.0 to 17.14.1 ([#33](https://github.com/unraid/js-standards/issues/33)) ([8be9015](https://github.com/unraid/js-standards/commit/8be90156d459aac34f76efab4072ad8b6f1cfd3b))
* **deps-dev:** bump typescript from 5.9.3 to 6.0.3 ([#11](https://github.com/unraid/js-standards/issues/11)) ([304cc01](https://github.com/unraid/js-standards/commit/304cc01fb7a7b227d95a4bc44e9d97d56fbabd73))
* **deps:** bump eslint-plugin-unicorn from 69.0.0 to 72.0.0 ([#27](https://github.com/unraid/js-standards/issues/27)) ([66ae14f](https://github.com/unraid/js-standards/commit/66ae14f56c4ffb788ee75b64e98aeb3fbb0329a8))
* **deps:** bump globals from 17.7.0 to 17.8.0 ([#34](https://github.com/unraid/js-standards/issues/34)) ([c3d58ec](https://github.com/unraid/js-standards/commit/c3d58ec7d1d80c8a6eefa918fa8b9d461c82195a))

## [1.5.0](https://github.com/unraid/js-standards/compare/js-standards-v1.4.0...js-standards-v1.5.0) (2026-07-24)


### Features

* **eslint:** add react concern ([#28](https://github.com/unraid/js-standards/issues/28)) ([0ff091e](https://github.com/unraid/js-standards/commit/0ff091e039594e8c3d7ec6bdaceb4e251c9361fe))


### Bug Fixes

* **eslint:** make react concern ESLint 10 native via [@eslint-react](https://github.com/eslint-react) ([#31](https://github.com/unraid/js-standards/issues/31)) ([63b1fa7](https://github.com/unraid/js-standards/commit/63b1fa7dd08bb1eaf023695fd3ef7fbd78ec2e6b))


### Chores

* **deps:** bump eslint-plugin-sonarjs from 4.1.0 to 4.2.0 ([#26](https://github.com/unraid/js-standards/issues/26)) ([b8314d0](https://github.com/unraid/js-standards/commit/b8314d03bfd10ff5a4e02f60ad04c850c497b77c))
* **deps:** bump prettier from 3.9.4 to 3.9.6 ([#25](https://github.com/unraid/js-standards/issues/25)) ([b5afa7f](https://github.com/unraid/js-standards/commit/b5afa7f67995a6fbb598a59e9b7ec2eae47883cb))
* **deps:** bump typescript-eslint from 8.63.0 to 8.65.0 ([#24](https://github.com/unraid/js-standards/issues/24)) ([bae6bc8](https://github.com/unraid/js-standards/commit/bae6bc832dd68b5b1416ce0ec0a85637e6ace78d))


### Documentation

* document TypeScript 7 (tsgo) linting via oxlint-tsgolint ([#30](https://github.com/unraid/js-standards/issues/30)) ([6928959](https://github.com/unraid/js-standards/commit/6928959049c040955f8b039591e666c19eb12639))

## [1.4.0](https://github.com/unraid/js-standards/compare/js-standards-v1.3.2...js-standards-v1.4.0) (2026-07-13)


### Features

* **stylelint:** add shared Stylelint configs for CSS + design tokens ([#22](https://github.com/unraid/js-standards/issues/22)) ([6f8fafb](https://github.com/unraid/js-standards/commit/6f8fafbc7bff862b45ecc653fb14e5f1797a2406))

## [1.3.2](https://github.com/unraid/js-standards/compare/js-standards-v1.3.1...js-standards-v1.3.2) (2026-07-13)


### Bug Fixes

* **eslint:** restore prefer-top-level type imports; the [#19](https://github.com/unraid/js-standards/issues/19) flip was unnecessary ([#20](https://github.com/unraid/js-standards/issues/20)) ([20ddc94](https://github.com/unraid/js-standards/commit/20ddc949e85b33e8de4c1bb8005ee679709f3189))

## [1.3.1](https://github.com/unraid/js-standards/compare/js-standards-v1.3.0...js-standards-v1.3.1) (2026-07-13)


### Bug Fixes

* **eslint:** resolve type-import rule conflict by pinning all three to inline ([#19](https://github.com/unraid/js-standards/issues/19)) ([52bfb2b](https://github.com/unraid/js-standards/commit/52bfb2bc2e4245a8afb3eb1f5ca683b0eacd8d19))


### Documentation

* add CSS conventions ([#17](https://github.com/unraid/js-standards/issues/17)) ([bfc0fe9](https://github.com/unraid/js-standards/commit/bfc0fe93f61f426fe6662b746bd093a86bd35d4f))

## [1.3.0](https://github.com/unraid/js-standards/compare/js-standards-v1.2.0...js-standards-v1.3.0) (2026-07-08)


### Features

* **eslint:** steer data-loading $fetch to useFetch/useAsyncData in Nuxt SFCs ([#15](https://github.com/unraid/js-standards/issues/15)) ([75507b1](https://github.com/unraid/js-standards/commit/75507b1622e00f861d25b5aad63a068c6c113c76))

## [1.2.0](https://github.com/unraid/js-standards/compare/js-standards-v1.1.1...js-standards-v1.2.0) (2026-07-08)


### Features

* @unraid/js-standards anti-slop presets (eslint/prettier/tsconfig/knip) ([9bd18e1](https://github.com/unraid/js-standards/commit/9bd18e11d38d082e75753cbbd8fac217c8b814f1))
* add node preset, node tsconfig, and runtime/ ignore for Lambdas ([#14](https://github.com/unraid/js-standards/issues/14)) ([fc25423](https://github.com/unraid/js-standards/commit/fc254232590c3ac5271a3945767a5fec9b8e4480))
* **eslint:** add opt-in strict-size preset; two-tier function length ([#6](https://github.com/unraid/js-standards/issues/6)) ([22604fb](https://github.com/unraid/js-standards/commit/22604fb9a78ee01ce573fe8f7e65f19041bb7c61))
* **eslint:** require strictNullChecks; align oxlint eqeqeq with eslint ([#4](https://github.com/unraid/js-standards/issues/4)) ([58ea5fc](https://github.com/unraid/js-standards/commit/58ea5fc5889ab050e71910d3e5e95b9781270c02))
* **oxlint:** add shared oxlint/base pre-pass config ([5a2f20c](https://github.com/unraid/js-standards/commit/5a2f20c4335baf0791f90569189b131268848536))
* **oxlint:** add type-aware preset (base + pedantic, ~2.8s full type-safety on CAW) ([5dfbe24](https://github.com/unraid/js-standards/commit/5dfbe24e6c753d0c08e3a138bbc599e12320e43e))
* **oxlint:** eslint/oxlint dedupe concern + pre-pass workflow docs ([a34755d](https://github.com/unraid/js-standards/commit/a34755d0d132ae6d897a0d67abc9953cb7485918))
* **release:** cut a release for every conventional commit type ([#12](https://github.com/unraid/js-standards/issues/12)) ([56dc65d](https://github.com/unraid/js-standards/commit/56dc65d69274adea2d748e2d6725336cdf9cefbe))


### Bug Fixes

* **eslint/nuxt:** resolve FlatConfigComposer to array via top-level await ([1de7ee5](https://github.com/unraid/js-standards/commit/1de7ee5cff4f16f7ebc51ecd786093364128b01e))
* **eslint/oxlint:** destructure builder from default export (no named export) ([832b4b0](https://github.com/unraid/js-standards/commit/832b4b0e4e2dc89c1f7c5a2f03bd8dfb834a0695))
* **eslint:** disable premature unicorn/prefer-uint8array-base64 ([#7](https://github.com/unraid/js-standards/issues/7)) ([97d6364](https://github.com/unraid/js-standards/commit/97d63646da3490d1d2be116c5403f9f756d1b4e5))
* **knip:** drop entry/project overrides that defeat Nuxt auto-detection ([e9eb4fd](https://github.com/unraid/js-standards/commit/e9eb4fd431bea800add1f4e29ea9f80c615609f3))


### Reverts

* keep ESLint authoritative (vue/sonarjs/deslop/2 type-aware rules); oxlint = fast pre-pass + optional type-aware advisory ([a7fbc4b](https://github.com/unraid/js-standards/commit/a7fbc4b112396aa97256803d4e9f2660f13c49e8))


### Refactors

* **eslint:** split into composable concerns (typescript/anti-slop/vue/cloudflare-workers/testing); retune tiers ([52a4f03](https://github.com/unraid/js-standards/commit/52a4f0329316bf6daaa26cb95a7cd589d40a5203))
* reframe as code-quality presets (rename anti-slop concern to quality, drop AI references) ([269dd8e](https://github.com/unraid/js-standards/commit/269dd8e7615bb6c77b21161ef24102e6ac3624f1))


### Chores

* configure for public npm publish (release-please + OIDC, matches @unraid/shared-callbacks setup) ([56ef01e](https://github.com/unraid/js-standards/commit/56ef01e812275df3a749d997f807a831c22fb187))
* **deps:** bump typescript-eslint from 8.62.1 to 8.63.0 ([#10](https://github.com/unraid/js-standards/issues/10)) ([9bb8153](https://github.com/unraid/js-standards/commit/9bb8153a745b22c85254d6bc5277fc10e74790af))
* **main:** release 1.0.0 ([#2](https://github.com/unraid/js-standards/issues/2)) ([3364998](https://github.com/unraid/js-standards/commit/3364998f6d944f82e481c80bee885a4cc12c75b0))
* **main:** release 1.1.0 ([#5](https://github.com/unraid/js-standards/issues/5)) ([8209036](https://github.com/unraid/js-standards/commit/82090369f58a6993a05a431be1267b28ed35658d))
* **main:** release 1.1.1 ([#8](https://github.com/unraid/js-standards/issues/8)) ([69eb2c5](https://github.com/unraid/js-standards/commit/69eb2c5eac32a6f259a3e66774894908abfea99e))
* Set npm as the package ecosystem for Dependabot ([f497f21](https://github.com/unraid/js-standards/commit/f497f215236532acc30d795febf694d562d70a95))


### Documentation

* **knip:** note Nuxt 4 app/ srcDir entry hint ([342d0af](https://github.com/unraid/js-standards/commit/342d0afee1fe0262e25dac4c738f56aae87e7775))
* no-restricted-imports/plugin-dedupe gotchas + ESLint-vs-Biome/Oxlint rationale ([63228d9](https://github.com/unraid/js-standards/commit/63228d9eda5666316db8b9e2dafc7cd39edc1c16))
* **oxlint:** document type-aware tier + coverage gaps ([da642f0](https://github.com/unraid/js-standards/commit/da642f0119d7624c335a411c19a3de88fc99a5c9))

## [1.1.1](https://github.com/unraid/js-standards/compare/v1.1.0...v1.1.1) (2026-07-07)


### Bug Fixes

* **eslint:** disable premature unicorn/prefer-uint8array-base64 ([#7](https://github.com/unraid/js-standards/issues/7)) ([97d6364](https://github.com/unraid/js-standards/commit/97d63646da3490d1d2be116c5403f9f756d1b4e5))

## [1.1.0](https://github.com/unraid/js-standards/compare/v1.0.0...v1.1.0) (2026-07-03)


### Features

* **eslint:** add opt-in strict-size preset; two-tier function length ([#6](https://github.com/unraid/js-standards/issues/6)) ([22604fb](https://github.com/unraid/js-standards/commit/22604fb9a78ee01ce573fe8f7e65f19041bb7c61))
* **eslint:** require strictNullChecks; align oxlint eqeqeq with eslint ([#4](https://github.com/unraid/js-standards/issues/4)) ([58ea5fc](https://github.com/unraid/js-standards/commit/58ea5fc5889ab050e71910d3e5e95b9781270c02))

## 1.0.0 (2026-07-01)


### Features

* @unraid/js-standards anti-slop presets (eslint/prettier/tsconfig/knip) ([9bd18e1](https://github.com/unraid/js-standards/commit/9bd18e11d38d082e75753cbbd8fac217c8b814f1))
* **oxlint:** add shared oxlint/base pre-pass config ([5a2f20c](https://github.com/unraid/js-standards/commit/5a2f20c4335baf0791f90569189b131268848536))
* **oxlint:** add type-aware preset (base + pedantic, ~2.8s full type-safety on CAW) ([5dfbe24](https://github.com/unraid/js-standards/commit/5dfbe24e6c753d0c08e3a138bbc599e12320e43e))
* **oxlint:** eslint/oxlint dedupe concern + pre-pass workflow docs ([a34755d](https://github.com/unraid/js-standards/commit/a34755d0d132ae6d897a0d67abc9953cb7485918))


### Bug Fixes

* **eslint/nuxt:** resolve FlatConfigComposer to array via top-level await ([1de7ee5](https://github.com/unraid/js-standards/commit/1de7ee5cff4f16f7ebc51ecd786093364128b01e))
* **eslint/oxlint:** destructure builder from default export (no named export) ([832b4b0](https://github.com/unraid/js-standards/commit/832b4b0e4e2dc89c1f7c5a2f03bd8dfb834a0695))
* **knip:** drop entry/project overrides that defeat Nuxt auto-detection ([e9eb4fd](https://github.com/unraid/js-standards/commit/e9eb4fd431bea800add1f4e29ea9f80c615609f3))


### Reverts

* keep ESLint authoritative (vue/sonarjs/deslop/2 type-aware rules); oxlint = fast pre-pass + optional type-aware advisory ([a7fbc4b](https://github.com/unraid/js-standards/commit/a7fbc4b112396aa97256803d4e9f2660f13c49e8))
