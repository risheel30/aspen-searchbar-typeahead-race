module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/tests/setupAfterEnv.cjs'],
  moduleFileExtensions: ['js', 'jsx', 'json'],
  testMatch: ['**/tests/**/*.test.jsx', '**/tests/**/*.test.js'],
  transform: {
    '^.+\\.(js|jsx)$': 'babel-jest'
  },
  testEnvironmentOptions: {
    customExportConditions: ['']
  }
};
