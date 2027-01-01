# Import, render and API budgets

AKR-005 records the v0.7.1 baseline for [the quality policy](../.itiha/decisions/0006-quality-and-delivery.md). Reproduce it in a clean checkout with the checked-in lockfile.

```sh
npm ci
npm run build
node scripts/check-budgets.mjs --self-test
```

The check reads built JavaScript and declarations. Run it after the build completes. The ordinary command without `--self-test` checks the same limits without injecting synthetic regressions.

## Import cost and public API

| Entry | Raw bytes | Raw cap | Gzip bytes | Gzip cap | Required names |
| --- | ---: | ---: | ---: | ---: | ---: |
| akara-tamagui | 133,884 | 160,768 | 22,660 | 27,648 | 145 |
| akara-tamagui/config | 16,367 | 20,480 | 3,635 | 5,120 | 19 |
| akara-tamagui/native | 48,666 | 59,392 | 8,980 | 11,264 | 8 |

The checker follows relative imports and re-exports from each package ESM entry, counts each file once, normalizes line endings, joins modules with a newline and compresses with gzip level 9. Raw and gzip caps allow 20% growth rounded up to whole KiB. These figures exclude peer dependencies and represent the pre-tree-shaking cost of Akara's own built ESM graph. They do not predict a particular Metro or production web bundle.

The [baseline](../scripts/budgets.json) lists required value and type names for each public declaration entry. Additions are allowed. Removing a name fails even if a replacement keeps the count unchanged. The [strict TypeScript fixture](../scripts/fixtures/public-api.tsx) also compiles consumer imports through package exports, covering branded configuration, a controlled dialog, button and input props, native wrappers and an invalid open state. These are selected contracts. The full prop surface also needs review when changing signatures.

## Server render time

| React fixture | Baseline median per render | Regression cap |
| --- | ---: | ---: |
| signIn, one provider with an input and button | 7.848 ms | 32 ms |
| list, one provider with 20 text rows | 3.645 ms | 24 ms |

Measured on Linux with Node 24.24.0, React 19.1.0 and Tamagui 2.7.7. The script enables production mode, checks the result contains the expected content, warms each fixture with 12 renders and records the median of 11 batches of eight renders. Times include element construction and static HTML generation. The generous caps target large regressions on shared CI runners. A repeat on the same checkout yielded 4.520 ms and 2.349 ms, respectively. Device interaction, layout and animation performance require separate platform measurements.

## Regression evidence

The self-test simulates an oversized web entry, a removed NativeDialog and a slow signIn fixture in memory. It asserts the guard reports all three failures. Two independent probes in a temporary build also confirmed real failures.

- Appending a 30,000-character comment to the web entry increased its raw size to 163,890 bytes and failed the 160,768-byte guard.
- Renaming NativeDialog in the native declaration caused the public fixture to fail with TS2305.

Investigate changes in imports, emitted code, declaration shape and fixture behavior before proposing threshold changes. Document measurements and migration impact in the PR. Preserve the original version baseline when extending the set of public entry points.
