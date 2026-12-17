// Jest does not use Vite, so everything Vite normally does for the app (JSX,
// CSS, images, import.meta.env) is set up here. Vite's own config is untouched.
export default {
  testEnvironment: 'jsdom', // a simulated browser: document, localStorage, events
  testMatch: ['<rootDir>/tests/**/*.test.{js,jsx}'],

  // Runs before the test framework loads / before each test file.
  setupFiles: ['<rootDir>/testing/polyfills.js'],
  setupFilesAfterEnv: ['<rootDir>/testing/setupTests.js'],

  // Babel settings live here instead of in babel.config.js, so no other tool in
  // the project picks them up.
  transform: {
    '^.+\\.jsx?$': [
      'babel-jest',
      {
        babelrc: false,
        configFile: false,
        presets: [
          ['@babel/preset-env', { targets: { node: 'current' } }],
          ['@babel/preset-react', { runtime: 'automatic' }],
        ],
        plugins: ['./testing/babel-plugin-vite-env.cjs'],
      },
    ],
  },

  // Jest cannot read CSS or images; replace them with small stand-ins.
  moduleNameMapper: {
    '\\.css$': '<rootDir>/testing/mocks/style.cjs',
    '\\.(png|jpe?g|gif|svg|webp)$': '<rootDir>/testing/mocks/file.cjs',
  },

  // `npm run test:coverage`. main.jsx files only start the app.
  collectCoverageFrom: ['src/**/*.{js,jsx}', '!src/**/main.jsx'],
  coverageDirectory: 'testing/coverage',
};
