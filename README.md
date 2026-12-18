# Reproduction for stryker-js#6319

Stryker stops with `RangeError: Invalid string length` right after the initial test run when a checker is enabled and the mutants carry many covering test ids.

`CheckerFacade.group` sends every mutant, including its `coveredBy` test ids, to the checker process in a single message. Its size is roughly mutants × covering tests × test id length, and it fails once it passes V8's maximum string length of 536,870,888 characters.

This repository hits that limit with one small module that every test goes through:

- `scripts/generate-widely-used-module.mjs` writes `src/widely-used.ts` with 500 functions, which gives 3,503 mutants.
- `test/widely-used.test.ts` defines 3,000 mocha tests that all call into that module, so every mutant is covered by all 3,000 tests.
- Each mocha test id (its full title) is about 110 characters, so the `group` message holds about 1.15 billion characters of test ids.

## Steps

```shell
npm ci
npm run generate
npx stryker run
```

The [`Reproduce`](.github/workflows/reproduce.yml) workflow runs the same steps on Node.js 24.

## Result

```
INFO Instrumenter Instrumented 1 source file(s) with 3503 mutant(s)
INFO DryRunExecutor Initial test run succeeded. Ran 3000 tests in 1 second (net 654 ms, overhead 787 ms).
ERROR Stryker Unexpected error occurred while running Stryker RangeError: Invalid string length
    at JSON.stringify (<anonymous>)
    at serialize (node_modules/@stryker-mutator/core/dist/src/utils/string-utils.js:19:17)
    at ChildProcessProxy.send (node_modules/@stryker-mutator/core/dist/src/child-proxy/child-process-proxy.js:61:26)
    at node_modules/@stryker-mutator/core/dist/src/child-proxy/child-process-proxy.js:88:26
```

Without `checkers: ['typescript']` in `stryker.config.mjs`, the run gets past this point.
