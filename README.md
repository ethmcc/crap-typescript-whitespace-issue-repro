# Nested callback coverage reproduction

This reproduces the issue described in the repository's `ISSUE.md`: coverage
for the nested `apply` callback is reported as ambiguous and becomes N/A.

Both fixtures execute the same callbacks. In `src/repro-a.ts`, the outer body’s numeric end column extends one space beyond the TypeScript body. In `src/repro-b.ts`, the property ends on its own line and Istanbul emits a null end column. `run` invokes the
callback passed to it, and `transaction` creates `apply` as an arrow function
that calls `run` with another nested callback.

## Run

Requires Node.js and npm. From this directory:

```sh
npm ci
npm run repro
```

`npm test` writes Istanbul JSON coverage to `coverage/coverage-final.json`.
`npm run analyze` then analyzes both source files using the pinned analyzer
versions.

## Compare the results

Each variant calls the same `run` and `publish` helpers. Compare the `apply`
rows by source line in the analyzer output.

| File | Function | Layout | Reported statement coverage for `apply` |
| --- | --- | --- | --- |
| repro-a.ts | transaction | Space before the closing brace | N/A |
| repro-a.ts | transactionWithoutSpace | Space removed | 100% |
| repro-b.ts | transaction | Single-line call at end of property line | N/A |
| repro-b.ts | transactionSplitCall | Inner arrow on its own line inside the call | 100% |
| repro-b.ts | transactionBlockBody | Block body with explicit return | 100% |
