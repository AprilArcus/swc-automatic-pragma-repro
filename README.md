# TypeScript transform retains a type-only React import with the automatic JSX runtime

## Description

With `jsc.transform.react.runtime` set to `"automatic"`, SWC emits JSX
through `react/jsx-runtime` but retains `import React from "react"` when
the only reference to `React` is in a TypeScript type annotation. The
retained import adds a runtime dependency.

Reproduced with `@swc/core@1.15.47`.

## Repro

run `npm test` in this repository.

## Actual behavior

The output contains both imports.

```JavaScript
import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import React from "react";
```

## Expected behavior

SWC should erase the `React.ReactNode` annotation and elide the now-unused
`React` import. The `react/jsx-runtime` import should remain.

## Additional context

Setting both `pragma` and `pragmaFrag` to unused identifiers removes the
React import while preserving the generated JSX calls. Setting either
option alone leaves the import in place. The TypeScript pass appears to
count both classic pragma roots as identifier uses even when the
configured JSX runtime is `automatic`.
