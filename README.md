# VetReact

Sistema de gestión veterinaria construido como SPA con React 19 y Vite 8.

## Stack Tecnológico

| Categoría | Tecnología | Versión |
|-----------|-----------|---------|
| Framework | React | 19.2 |
| Enrutamiento | React Router DOM | 7.18 |
| Bundler | Vite | 8.2 |
| Testing | Jest + jsdom | 30.4 |
| Virtualización | react-window | 2.3 |
| Linting | ESLint | 10.8 |
| Formateo | Prettier | 3.9 |

## Scripts

```bash
npm run dev          # Servidor de desarrollo con HMR
npm run build        # Build de producción → dist/
npm run preview      # Servir dist/ localmente
npm run lint         # Verificar linting (ejecutar antes de tests)
npm run lint:fix     # Auto-corregir linting
npm run format       # Formatear con Prettier
npm run format:check # Verificar formato
npm run test         # Ejecutar suite de Jest
npm run test:watch   # Jest en modo watch
npm run test:coverage# Jest con cobertura
Nota: npm install requiere --legacy-peer-deps por un conflicto de peer deps entre @babel/preset-env@8 y @babel/core@7.
Arquitectura
src/
├── app/            # Layout, providers, rutas
├── components/     # Componentes UI compartidos (Button, Modal, Toast, Card, ErrorBoundary)
├── features/       # Dominios de negocio (8 features)
├── pages/          # Páginas/rutas de la aplicación
├── shared/         # Tokens de diseño, estilos globales, utilidades
└── assets/         # Imágenes y estáticos
Features de negocio:
Feature
appointments
availability
medical-records
owners
pets
scheduling
services
vets
Conceptos React Aplicados
React Context (4 providers)
Providers anidados en main.jsx: ThemeProvider → SessionProvider → AuthProvider. Cada contexto incluye un hook personalizado con guard (throw si se usa fuera del provider).
- src/app/providers/auth-context.js — useAuth()
- src/app/providers/theme-context.js — useTheme()
- src/app/providers/session-context.js — useSession()
- src/components/ui/ToastContext.js — useToast()
React Router v7
Rutas anidadas via <Outlet /> en AppLayout. Rutas protegidas con RequireAuth (redirect a /auth/login) y PublicOnly (redirect a / si ya autenticado).
- src/app/routes/AppRouter.jsx — Árbol de rutas completo
- src/app/routes/RequireAuth.jsx — Guards de autenticación
Custom Hooks (14 hooks)
Hooks de datos con patrón AbortController para cleanup:
// Patrón usado en todos los hooks de datos
const controllerRef = useRef(new AbortController())
useEffect(() => { load(); return () => controllerRef.current.abort() }, [])
Hooks derivados que componen otros hooks: useSchedulingGrid (compone useVets + useAppointmentsByDate), useAvailabilityOverview.
Error Boundaries
Componente de clase con getDerivedStateFromError + componentDidCatch. Soporta fallback custom y callback onError.
- src/components/ui/ErrorBoundary.jsx
- Usado en rutas (OwnersPage, OwnerProfilePage) y BookingPanel
Suspense + React 19 use()
- Lazy loading: React.lazy para ReportsPage con fallback
- Concurrent data: use(promise) en OwnerProfilePage con promise cache para evitar re-fetch
// Promise cache pattern
const usePromise = (key, factory) => {
  if (!cache.has(key)) cache.set(key, factory())
  return cache.get(key)
}
useReducer
Wizard multi-paso en OwnerPetWizard con 7 acciones: UPDATE_OWNER_FIELD, UPDATE_PET_FIELD, NEXT_STEP, PREVIOUS_STEP, SET_ERRORS, SET_SUBMITTING, SET_SUBMIT_ERROR, RESET.
useMemo / useCallback
- useMemo: valores de contexto, datos derivados en scheduling grid, listas filtradas
- useCallback: funciones load/refetch en todos los hooks de datos, handlers de UI
Portals
- src/components/ui/Modal.jsx → #modal-root
- src/components/ui/ToastProvider.jsx → #toast-root
useTransition
Búsqueda de propietarios con startTransition para mantener UI responsive durante filtrado de listas grandes.
- src/features/owners/hooks/useOwnerSearch.js
Performance
- React.memo en componentes del scheduling grid (SchedulingGrid, GridHeader, GridCell, TimeColumn)
- react-window <Grid> con virtualización 2D y overscanCount=5
- Polimorfismo en Button con prop as (renderiza como cualquier elemento)
Diseño
- CSS Modules con convención camelCase
- Design tokens en src/shared/styles/tokens.css (custom properties HSL)
- Dark mode via clase dark en <html> sincronizada con localStorage
Testing
Jest 30 con entorno jsdom. Tests en carpeta tests/ (no co-located con src).
npm run test              # Suite completa
npx jest tests/path.spec.js  # Test individual
Setup: tests/setup.js importa @testing-library/jest-dom. Mock API expone ApiClient.getMockStore() — no usa fetch real.
Instalación
git clone <repo-url>
cd vetReact
npm install --legacy-peer-deps
npm run dev# VetReact

Sistema de gestión veterinaria construido como SPA con React 19 y Vite 8.

## Stack Tecnológico

| Categoría | Tecnología | Versión |
|-----------|-----------|---------|
| Framework | React | 19.2 |
| Enrutamiento | React Router DOM | 7.18 |
| Bundler | Vite | 8.2 |
| Testing | Jest + jsdom | 30.4 |
| Virtualización | react-window | 2.3 |
| Linting | ESLint | 10.8 |
| Formateo | Prettier | 3.9 |

## Scripts

```bash
npm run dev          # Servidor de desarrollo con HMR
npm run build        # Build de producción → dist/
npm run preview      # Servir dist/ localmente
npm run lint         # Verificar linting (ejecutar antes de tests)
npm run lint:fix     # Auto-corregir linting
npm run format       # Formatear con Prettier
npm run format:check # Verificar formato
npm run test         # Ejecutar suite de Jest
npm run test:watch   # Jest en modo watch
npm run test:coverage# Jest con cobertura
Nota: npm install requiere --legacy-peer-deps por un conflicto de peer deps entre @babel/preset-env@8 y @babel/core@7.
Arquitectura
src/
├── app/            # Layout, providers, rutas
├── components/     # Componentes UI compartidos (Button, Modal, Toast, Card, ErrorBoundary)
├── features/       # Dominios de negocio (8 features)
├── pages/          # Páginas/rutas de la aplicación
├── shared/         # Tokens de diseño, estilos globales, utilidades
└── assets/         # Imágenes y estáticos
Features de negocio:
Feature
appointments
availability
medical-records
owners
pets
scheduling
services
vets
Conceptos React Aplicados
React Context (4 providers)
Providers anidados en main.jsx: ThemeProvider → SessionProvider → AuthProvider. Cada contexto incluye un hook personalizado con guard (throw si se usa fuera del provider).
- src/app/providers/auth-context.js — useAuth()
- src/app/providers/theme-context.js — useTheme()
- src/app/providers/session-context.js — useSession()
- src/components/ui/ToastContext.js — useToast()
React Router v7
Rutas anidadas via <Outlet /> en AppLayout. Rutas protegidas con RequireAuth (redirect a /auth/login) y PublicOnly (redirect a / si ya autenticado).
- src/app/routes/AppRouter.jsx — Árbol de rutas completo
- src/app/routes/RequireAuth.jsx — Guards de autenticación
Custom Hooks (14 hooks)
Hooks de datos con patrón AbortController para cleanup:
// Patrón usado en todos los hooks de datos
const controllerRef = useRef(new AbortController())
useEffect(() => { load(); return () => controllerRef.current.abort() }, [])
Hooks derivados que componen otros hooks: useSchedulingGrid (compone useVets + useAppointmentsByDate), useAvailabilityOverview.
Error Boundaries
Componente de clase con getDerivedStateFromError + componentDidCatch. Soporta fallback custom y callback onError.
- src/components/ui/ErrorBoundary.jsx
- Usado en rutas (OwnersPage, OwnerProfilePage) y BookingPanel
Suspense + React 19 use()
- Lazy loading: React.lazy para ReportsPage con fallback
- Concurrent data: use(promise) en OwnerProfilePage con promise cache para evitar re-fetch
// Promise cache pattern
const usePromise = (key, factory) => {
  if (!cache.has(key)) cache.set(key, factory())
  return cache.get(key)
}
useReducer
Wizard multi-paso en OwnerPetWizard con 7 acciones: UPDATE_OWNER_FIELD, UPDATE_PET_FIELD, NEXT_STEP, PREVIOUS_STEP, SET_ERRORS, SET_SUBMITTING, SET_SUBMIT_ERROR, RESET.
useMemo / useCallback
- useMemo: valores de contexto, datos derivados en scheduling grid, listas filtradas
- useCallback: funciones load/refetch en todos los hooks de datos, handlers de UI
Portals
- src/components/ui/Modal.jsx → #modal-root
- src/components/ui/ToastProvider.jsx → #toast-root
useTransition
Búsqueda de propietarios con startTransition para mantener UI responsive durante filtrado de listas grandes.
- src/features/owners/hooks/useOwnerSearch.js
Performance
- React.memo en componentes del scheduling grid (SchedulingGrid, GridHeader, GridCell, TimeColumn)
- react-window <Grid> con virtualización 2D y overscanCount=5
- Polimorfismo en Button con prop as (renderiza como cualquier elemento)
Diseño
- CSS Modules con convención camelCase
- Design tokens en src/shared/styles/tokens.css (custom properties HSL)
- Dark mode via clase dark en <html> sincronizada con localStorage
Testing
Jest 30 con entorno jsdom. Tests en carpeta tests/ (no co-located con src).
npm run test              # Suite completa
npx jest tests/path.spec.js  # Test individual
Setup: tests/setup.js importa @testing-library/jest-dom. Mock API expone ApiClient.getMockStore() — no usa fetch real.
Instalación
git clone <repo-url>
cd vetReact
npm install --legacy-peer-deps
npm run dev
