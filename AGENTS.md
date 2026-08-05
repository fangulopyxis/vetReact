# AGENTS.md

## Commands (verified)

| Command                 | What it does                                                     |
| ----------------------- | ---------------------------------------------------------------- |
| `npm run dev`           | Vite dev server (HMR)                                            |
| `npm run build`         | Production Vite build → `dist/`                                  |
| `npm run preview`       | Serve `dist/` locally                                            |
| `npm run lint`          | ESLint — **always run before tests**                             |
| `npm run lint:fix`      | ESLint auto-fix                                                  |
| `npm run format`        | Prettier write (auto-formats on save via this script)            |
| `npm run format:check`  | Prettier check                                                   |
| `npm test`              | Run the full Jest suite                                          |
| `npm run test:watch`    | Jest in watch mode                                               |
| `npm run test:coverage` | Jest with coverage                                               |
| `npx jest <path>`       | Run a single test file, e.g. `npx jest tests/api/client.spec.js` |

## Project basics

- **React 19** + **React Router DOM v7** + **Vite 8**. No UI framework (no Tailwind/MUI/Chakra), no state lib (no Redux/Zustand) — state is React Context only.
- **JavaScript only** (no TypeScript). Strict mode is on in `main.jsx`.
- Project is **ESM**: `package.json` has `"type": "module"`. All config files (`jest.config.js`, `babel.config.js`, `prettier.config.js`, `eslint.config.js`) use `export default`, NOT `module.exports`. This is a common trip-up.
- Run order matters: **lint → format → test → build**. ESLint is strict (`react-refresh/only-export-components`).

## npm install gotcha

`npm install` (any new dep) **must** use `--legacy-peer-deps`. Reason: `@babel/preset-env@8` is declared as a dev dep but `@babel/core` resolves to v7 (pulled in transitively). This pre-existing peer mismatch makes default `npm i` fail with `ERESOLVE`. Prettier and `@testing-library/dom` (a jest-dom peer) were added the same way.

## Tests (Jest 30 + jsdom)

- Tests live in **`tests/`** (top-level), **not** co-located with `src/`. Pattern: `*.spec.js` / `*.test.js`.
- Setup file: `tests/setup.js` — imports `@testing-library/jest-dom`.
- `jest.config.js` maps `*.css` → `identity-obj-proxy` and static assets (`*.svg/png/etc`) → `tests/__mocks__/file-mock.js`, and transpiles via `babel-jest`.
- The mock API's default `ApiClient.getMockStore()` / `setDelay(0)` are exposed for tests; the client does **not** use a real `fetch` — `customFetch` is `null` by default, so `mockFetch` is used. Don't be surprised there's no real network.

## Architecture notes

- **Layouts via `<Outlet />`**: in React Router v7, a component used as a route `element` renders child routes at an `<Outlet />`, **not** via a `children` prop. `AppLayout` (`src/app/layout/AppLayout.jsx`) is the exemplar — do not try to pass/consume `children` in route layouts.
- **Domain model pattern** (repeat for each feature under `src/features/<domain>/`):
  - `model/index.js` — JSDoc `@typedef` + `create<Entity>()`, `validate<Entity>()`, `is<Entity>()` guard. No business logic, no React.
  - `api/seed.js` — deterministic seed data built through the factory; cross-references other domains by `id`.
  - `api/index.js` — thin facade (`list/get/create/update/remove/seed`) bound to `ApiEndpoints` + `ApiClient`.
  - `hooks/` `components/` — stubs only, not wired.
- **Routes**: `src/app/routes/AppRouter.jsx` — index + protected shell under `AppLayout`, plus `/auth/login` under `PublicOnly`. `RequireAuth` (`src/app/routes/RequireAuth.jsx`) is currently wired only to the login gate; extend it for protected routes as auth is added.
- **Design tokens**: `src/shared/styles/tokens.css` (HSL custom properties) + `.module.css` everywhere + `utilities.css`. Reference tokens via `var(--...)` — do not hard-code colors/spacing.
- **No business features yet**: pages render placeholder skeletons (`PageSkeleton`); API facades and store are scaffolded but not consumed by UI.

## ESLint / Prettier

- `no-unused-vars` is configured with `ignoreRestSiblings: true`, so `const { a, ...rest } = obj; use(rest)` is fine in tests.
- React-refresh rule `only-export-components` forbids exporting non-component values (contexts/hooks) from `.jsx` files — contexts live in `.js` files (see `src/app/providers/`).

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.

Rules:

- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- Dirty graphify-out/ files are expected after hooks or incremental updates; dirty graph files are not a reason to skip graphify. Only skip graphify if the task is about stale or incorrect graph output, or the user explicitly says not to use it.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
