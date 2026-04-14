import assert from 'node:assert'
import test from 'node:test'
import { answers } from './index.js'

test('unknownRouteStatus', () => {
	assert.strictEqual(answers.unknownRouteStatus, '404',
		"Status for Not Found in fetch fallback.",
	)
})
