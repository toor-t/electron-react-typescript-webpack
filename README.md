# Electron + React + TypeScript + Webpack

## Development

Use Node.js 26.15.1 (see `.node-version`) and npm. Install dependencies with `npm ci`.

- `npm run build` builds the main process and renderer.
- `npm run start` builds and launches the application.
- `npm run start-dev` starts the development server and Electron.
- `npm run typecheck` checks TypeScript types.
- `npm test` runs component tests.
- `npm run test:e2e` builds and runs the Electron window test (requires a graphical display).
- `npm run pack` builds an unpacked application for the current platform.

On Linux, Electron requires its system libraries and a graphical session. In headless environments, use a virtual display.
