import js from '@eslint/js'
import ts from 'typescript-eslint'

export default [
  { ignores: ['dist/**', 'coverage/**', '.npm-cache/**'] },
  js.configs.recommended,
  ...ts.configs.recommended,
]
