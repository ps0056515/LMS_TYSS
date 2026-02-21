module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/__tests__/**/*.test.js', '**/*.test.js'],
  testPathIgnorePatterns: ['/node_modules/', 'scripts/parser.test.js'],
  collectCoverageFrom: ['services/**/*.js', 'routes/**/*.js', 'scripts/parser.js'],
  coverageDirectory: 'coverage'
};
