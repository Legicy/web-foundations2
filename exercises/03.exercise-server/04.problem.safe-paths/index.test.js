import assert from 'node:assert'
import test from 'node:test'
import { answers } from './index.js'

test('whyRejectDotDot', () => {
	assert.strictEqual(answers.whyRejectDotDot, 'path traversal',
		"Prevents escaping the intended public directory.",
	)
})
