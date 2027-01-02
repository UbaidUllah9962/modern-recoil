# Change Log

## UPCOMING
**_Add new changes here as they land_**

## 0.8.0-alpha.0 (2026-12-31)

- **Breaking:** Rename the package from `@recoiljs/refine` to `modern-recoil-refine`, as this is now a community-maintained fork.
- Add `enumObject()` checker for the values of an enum object. It is not in the TypeScript types yet.

## 0.1.1 (2022-08-17)

- Rename `boolean()` export to `bool()` since `boolean` is a reserved word (#1922, #1962, #1971)
- Remove reference to `native` directory in `package.json` to cleanup errors for `react-native`. (#1931)
- Export `Path` class for custom checkers. (#1950, #1956)
- Extend the failure message of `union()` and `or()` with each type. (#1961)

## 0.1.0 (2022-06-21)

Initial open source release
