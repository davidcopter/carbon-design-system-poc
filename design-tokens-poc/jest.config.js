module.exports = {
  testEnvironment: 'node',
  coverageDirectory: 'coverage',
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/**/*.test.{js,jsx}',
    '!src/**/__tests__/**',
  ],
  testMatch: [
    '**/__tests__/**/*.{js,jsx}',
    '**/*.{test,spec}.{js,jsx}',
  ],
  moduleFileExtensions: ['js', 'jsx'],
  verbose: true,
};
