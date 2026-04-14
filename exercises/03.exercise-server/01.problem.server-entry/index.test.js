import assert from 'node:assert'
import test from 'node:test'
import { answers } from './index.js'

test('pageRoutesFile', () => {
	assert.strictEqual(answers.pageRoutesFile, 'backend/routes.js',
		"Exports `pageRoutes`.",
	)
})

test('apiRoutesFile', () => {
	assert.strictEqual(answers.apiRoutesFile, 'backend/api.js',
		"Exports `apiRoutes`.",
	)
})
