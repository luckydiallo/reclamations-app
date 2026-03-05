const { pathsToModuleNameMapper } = require('ts-jest');

const {
  compilerOptions: { paths = {}, baseUrl = './' },
} = require('./tsconfig.json');

module.exports = {
  preset: 'jest-preset-angular',

  // 🔑 Ajout du transform pour TypeScript
  transform: {
     '^.+\\.(ts|mjs|js|html)$': 'ts-jest', // ts-jest va transformer TypeScript et .mjs
  },

  transformIgnorePatterns: ['node_modules/(?!@angular|rxjs|tslib)' ],

  resolver: 'jest-preset-angular/build/resolvers/ng-jest-resolver.js',

  setupFilesAfterEnv: ['<rootDir>/src/test/jest.setup.ts'],

  globals: {
    __VERSION__: 'test',
  },

  roots: ['<rootDir>', `<rootDir>/${baseUrl}`],
  modulePaths: [`<rootDir>/${baseUrl}`],

  cacheDirectory: '<rootDir>/target/jest-cache',
  coverageDirectory: '<rootDir>/target/test-results/',

  moduleNameMapper: pathsToModuleNameMapper(paths, {
    prefix: `<rootDir>/${baseUrl}/`,
  }),

  reporters: [
    'default',
    [
      'jest-junit',
      {
        outputDirectory: '<rootDir>/target/test-results/',
        outputName: 'TESTS-results-jest.xml',
      },
    ],
    [
      'jest-sonar',
      {
        outputDirectory: './target/test-results/jest',
        outputName: 'TESTS-results-sonar.xml',
      },
    ],
  ],

  testMatch: ['<rootDir>/src/main/webapp/app/login/login.component.spec.ts'],

  testEnvironment: 'jsdom',

  testEnvironmentOptions: {
    url: 'https://jhipster.tech',
  },
};