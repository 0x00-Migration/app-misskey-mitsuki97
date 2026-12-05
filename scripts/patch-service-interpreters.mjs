/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
if (process.platform !== 'linux') throw new Error('run this script from Linux')

const binaries = [
  'vendor/services/pg/bin/initdb',
  'vendor/services/pg/bin/postgres',
  'vendor/services/pg/bin/pg_ctl',
  'vendor/services/pg/bin/psql',
  'vendor/services/pg/bin/createdb',
  'vendor/services/redis/redis-server',
]
const interpreter = Buffer.from('/tmp/ld\0')
const serviceRoot = resolve(root, 'vendor/services')
const pgLib = resolve(serviceRoot, 'pg/lib')
const redisLib = resolve(serviceRoot, 'redis')

const maps = readFileSync('/proc/self/maps', 'utf8')
const loader = maps.match(/(?:^|\s)(\/[^\s]*\/ld-linux-x86-64\.so\.2)(?: \(deleted\))?$/m)?.[1]
if (!loader || !existsSync(loader)) throw new Error('could not find the running Linux dynamic loader')
copyFileSync(loader, '/tmp/ld')
chmodSync('/tmp/ld', 0o755)

for (const relativePath of binaries) {
  const path = resolve(root, relativePath)
  const binary = readFileSync(path)
  if (binary.subarray(0, 4).toString('hex') !== '7f454c46' || binary[4] !== 2 || binary[5] !== 1) {
    throw new Error(`${relativePath} is not a little-endian ELF64 binary`)
  }

  const programHeaderOffset = Number(binary.readBigUInt64LE(32))
  const programHeaderSize = binary.readUInt16LE(54)
  const programHeaderCount = binary.readUInt16LE(56)
  let interpreterOffset = -1
  let interpreterSize = 0

  for (let i = 0; i < programHeaderCount; i++) {
    const header = programHeaderOffset + i * programHeaderSize
    if (binary.readUInt32LE(header) === 3) {
      interpreterOffset = Number(binary.readBigUInt64LE(header + 8))
      interpreterSize = Number(binary.readBigUInt64LE(header + 32))
      break
    }
  }
  if (interpreterOffset < 0) throw new Error(`${relativePath} has no PT_INTERP segment`)
  if (interpreter.length > interpreterSize) throw new Error(`${relativePath} has no room for ${interpreter.toString()}`)

  binary.fill(0, interpreterOffset, interpreterOffset + interpreterSize)
  interpreter.copy(binary, interpreterOffset)
  writeFileSync(path, binary)
}

function elfFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name)
    return entry.isDirectory()
      ? elfFiles(path)
      : readFileSync(path).subarray(0, 4).toString('hex') === '7f454c46' ? [path] : []
  })
}

const bundled = new Set([
  ...elfFiles(resolve(serviceRoot, 'pg/bin')),
  ...elfFiles(resolve(serviceRoot, 'redis')),
])
const systemGlibc = /^(?:ld-linux-x86-64\.so\.2|lib(?:c|m|dl|pthread|rt|resolv|util|anl|BrokenLocale|nss_[^.]+)\.so(?:\.|$))/
// These SONAMEs must come from Dopame's Nix runtime, not the Ubuntu build host.
const guestLibraries = new Set(['libreadline.so.8', 'libtinfo.so.6'])
const copied = new Set()
const libraryPath = `${pgLib}:${redisLib}`
const required = new Set()

for (const binary of bundled) {
  const result = spawnSync('ldd', [binary], {
    encoding: 'utf8',
    env: { ...process.env, LD_LIBRARY_PATH: libraryPath },
  })
  if (result.status !== 0) throw new Error(`ldd failed for ${binary}: ${result.stderr}`)

  for (const line of result.stdout.split('\n')) {
    if (line.includes('not found')) throw new Error(`${binary}: ${line.trim()}`)
    const dependency = line.match(/=>\s+(\/[^\s]+)\s+\(/)?.[1] ?? line.match(/^\s*(\/[^\s]+)\s+\(/)?.[1]
    if (!dependency || dependency.startsWith(serviceRoot)) continue
    const name = dependency.split('/').at(-1)
    if (systemGlibc.test(name)) continue
    required.add(name)
    const destination = resolve(pgLib, name)
    if (guestLibraries.has(name)) {
      if (!existsSync(destination)) throw new Error(`missing Dopame-compatible ${name} in vendor/services/pg/lib`)
      continue
    }
    if (!existsSync(destination)) {
      copyFileSync(dependency, destination)
      copied.add(name)
    }
  }
}

console.log(`patched ${binaries.length} service binaries to use /tmp/ld`)
console.log(`bundled ${copied.size} non-glibc shared libraries in vendor/services/pg/lib`)
console.log(`service dependencies: ${[...required].sort().join(', ')}`)
