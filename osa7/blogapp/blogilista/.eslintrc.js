module.exports = {
  'env': {
    'browser': true,
    'commonjs': true,
    'es2021': true,
    'node': true
  },
  'overrides': [
    {
      'env': {
        'node': true
      },
      'files': [
        '.eslintrc.{js,cjs}'
      ],
      'parserOptions': {
        'sourceType': 'script'
      }
    }
  ],
  'parserOptions': {
    'ecmaVersion': 'latest'
  },
  'plugins': [
    '@stylistic/js'
  ],
  'extends': [
    'eslint:recommended',
    'prettier'
  ],
  'rules': {
    'eqeqeq': 'error',
    'no-console': 0,
    'no-unused-vars': 0
  }
}
