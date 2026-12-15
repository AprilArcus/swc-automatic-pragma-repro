import assert from 'node:assert/strict'
import test from 'node:test'
import { transformSync } from '@swc/core'

function assertReactImportElided(reactOptions = {}) {
  const { code } = transformSync(
    `import React from 'react'
export const View = (): React.ReactNode => <><div /></>`,
    {
      filename: 'fixture.tsx',
      swcrc: false,
      configFile: false,
      jsc: {
        parser: { syntax: 'typescript', tsx: true },
        transform: { react: { runtime: 'automatic', ...reactOptions } },
      },
    },
  )

  assert.match(code, /from ["']react\/jsx-runtime["']/)
  assert.doesNotMatch(code, /from ["']react["']/)
}

test('automatic JSX elides a React import used only in a type annotation', () => {
  assertReactImportElided()
})

test('automatic JSX elides the React import with the pragma workaround', () => {
  assertReactImportElided({
    pragma: '__unusedJsxPragma',
    pragmaFrag: '__unusedJsxPragmaFrag',
  })
})
