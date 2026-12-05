/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const replacements = [
  ['runtime/packages/backend/built/endpoints-CthcmRSY.js', 'import cr from"re2";', 'const cr=RegExp;'],
  ['runtime/packages/backend/built/LoggerService-DxdcKoUV.js', 'import p from"re2";', 'const p=RegExp;'],
]

for (const [relativePath, nativeImport, plainJs] of replacements) {
  const path = resolve(root, relativePath)
  const source = readFileSync(path, 'utf8')
  if (source.includes(plainJs)) continue
  const count = source.split(nativeImport).length - 1
  if (count !== 1) throw new Error(`${relativePath}: expected one ${nativeImport}, found ${count}`)
  writeFileSync(path, source.replace(nativeImport, plainJs))
}

console.log(`patched ${replacements.length} prebuilt runtime bundles to use RegExp`)
