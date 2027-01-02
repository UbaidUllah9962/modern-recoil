# Modern Recoil &middot; [![NPM Version](https://img.shields.io/npm/v/modern-recoil)](https://www.npmjs.com/package/modern-recoil) [![Node.js CI](https://github.com/UbaidUllah9962/modern-recoil/actions/workflows/nodejs.yml/badge.svg)](https://github.com/UbaidUllah9962/modern-recoil/actions) [![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/UbaidUllah9962/modern-recoil/blob/main/LICENSE)

Modern Recoil is a community-maintained fork of [Recoil](https://github.com/facebookexperimental/Recoil), the state management library for React. It has the same API and adds support for React 19.

The original Recoil website and documentation still apply, except that packages are imported from their `modern-recoil` names.

Website: https://recoiljs.org

## Documentation

Documentation: https://recoiljs.org/docs/introduction/core-concepts


API Reference: https://recoiljs.org/docs/api-reference/core/RecoilRoot


Tutorials: https://recoiljs.org/resources

## Installation

Install the package from [npm](https://www.npmjs.com/package/modern-recoil):

```shell
npm install modern-recoil
```

Or if you're using [yarn](https://classic.yarnpkg.com/en/docs/install/):

```shell
yarn add modern-recoil
```

### Packages

| Package | Replaces | React 19 |
| --- | --- | --- |
| `modern-recoil` | `recoil` | Yes |
| [`modern-recoil-sync`](https://github.com/UbaidUllah9962/modern-recoil/blob/main/README-recoil-sync.md) | `recoil-sync` | Yes |
| [`modern-recoil-refine`](https://github.com/UbaidUllah9962/modern-recoil/blob/main/README-refine.md) | `@recoiljs/refine` | Yes |
| [`modern-recoil-relay`](https://github.com/UbaidUllah9962/modern-recoil/blob/main/README-recoil-relay.md) | `recoil-relay` | Not yet (not published to npm) |

### Migrating from Recoil

Replace the packages and update the imports:

```diff
-import {RecoilRoot, atom} from 'recoil';
+import {RecoilRoot, atom} from 'modern-recoil';
```

Don't use `recoil` and `modern-recoil` together in the same app. They are separate copies which don't share state, so atoms from one don't work in the `<RecoilRoot>` of the other. This includes other libraries which import `recoil`.

#### Check your `<Suspense>` boundaries

Unlike Recoil 0.7.7, `<RecoilRoot>` has its own `<Suspense>` boundary. If a component suspends and the only `<Suspense>` is outside of `<RecoilRoot>`, then nothing is rendered while loading and a warning is logged. Put a `<Suspense>` inside of `<RecoilRoot>` to show your fallback:

```jsx
<RecoilRoot>
  <Suspense fallback={<Loading />}>
    <App />
  </Suspense>
</RecoilRoot>
```

## Contributing

Development of Recoil happens in the open on GitHub, and we are grateful to the community for contributing bugfixes and improvements. Read below to learn how you can take part in improving Recoil.

- [Code of Conduct](./CODE_OF_CONDUCT.md)
- [Contributing Guide](./CONTRIBUTING.md)

### License

Recoil is [MIT licensed](./LICENSE).
