# Linux Snow

A responsive Linux Snow website built with Vue 3, TypeScript, Vuetify, and Vite.

## Project structure

```text
src/
├── assets/          # Images, logo, and favicon
├── components/      # Shared UI components
├── config/          # Navigation and link configuration
├── layouts/         # Shared page layouts (TopBar)
├── locales/         # Translation messages (zh / en)
├── plugins/         # Vuetify setup and theme
├── router/          # Route definitions
├── views/           # Page components
├── App.vue
├── i18n.ts
├── main.ts
└── styles.css
```

## Development

```sh
pnpm install
pnpm dev
```

## Validation and production build

```sh
pnpm type-check
pnpm build
pnpm preview
```

The site includes Home, Arctic, Antarctic, and Plasma pages. On smaller screens, navigation is
available from the app-bar drawer.
