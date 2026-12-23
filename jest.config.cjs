module.exports = {
 testEnvironment: 'jsdom',
 testMatch: ['<rootDir>/test/components/**/*.spec.tsx'],
 transform: { '^.+\\.[jt]sx?$': 'babel-jest' },
 moduleNameMapper: {
  '\\.(jpg|jpeg|png|gif|svg)$': '<rootDir>/mocks/fileMock.js',
  '\\.(css|scss|sass)$': '<rootDir>/mocks/styleMock.js'
 }
};
