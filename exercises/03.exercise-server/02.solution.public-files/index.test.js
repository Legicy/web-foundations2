import assert from 'node:assert'
import test from 'node:test'
import { answers } from './index.js'

test('staticUrlPrefix', () => {
	assert.strictEqual(answers.staticUrlPrefix, '/public/',
		"Pathname prefix for static files in server.js fetch.",
	)
})
