import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as definitions from '@lilysandros/checked-exceptions'

test('only the base class and the non-wrapping method decorator are exported', () => {
  assert.deepEqual(Object.keys(definitions), ['CheckedException', 'throws'])
  class Failure extends definitions.CheckedException {}
  const cause = new Error('input')
  const failure = new Failure('read', { cause })
  assert.ok(failure instanceof Error)
  assert.equal(failure.cause, cause)
  assert.equal(definitions.throws(Failure)(() => {}, { kind: 'method' }), undefined)
})
