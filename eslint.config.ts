import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import { defineConfig } from 'eslint/config'
import stylistic from '@stylistic/eslint-plugin'

export default defineConfig([
	{
		files:
      ['**/*.{js,mjs,cjs,ts,mts,cts}'],
		plugins: {
			js,
			'@stylistic': stylistic,
		},
		extends: ['js/recommended'],
		languageOptions: {
			globals: globals.browser
		},
		rules: {
			'@stylistic/object-property-newline': ['error', { 'allowAllPropertiesOnSameLine': true }],
			'@stylistic/key-spacing': ['error', { 'mode': 'strict' }],
			'@stylistic/keyword-spacing': ['error', { 'before': true }],
			'@stylistic/object-curly-spacing': ['error', 'always'],
			'@stylistic/indent': ['error', 'tab'],
			'@stylistic/semi': ['error', 'never'],
			'@stylistic/arrow-spacing': ['error', { 'before': true, 'after': true }],
			'@stylistic/quotes': ['error', 'single']
		}
	},
	tseslint.configs.recommended,
])
