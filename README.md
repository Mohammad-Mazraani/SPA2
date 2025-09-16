# @acme/ui-components

Accessible, reusable React components with Storybook docs.

## Install

```bash
npm i @acme/ui-components
# peer deps
npm i react react-dom
```

## Usage

```tsx
import { Button, TextField, Modal, Tabs, TabList, Tab, TabPanels, TabPanel } from '@acme/ui-components';

export function App() {
  return (
    <div>
      <Button variant="primary">Click me</Button>
      <TextField label="Email" placeholder="you@example.com" />
    </div>
  );
}
```

## Components

- Button: variants `primary | secondary | ghost`, sizes `sm | md | lg`, `isLoading`, `icon`
- TextField: `label`, optional `description`, `error`, `startIcon`, `endIcon`
- Modal: `isOpen`, `onClose`, `title`, `children`, `initialFocusRef`
- Tabs: `Tabs`, `TabList`, `Tab`, `TabPanels`, `TabPanel`

## Accessibility

- ARIA attributes for inputs, dialogs, tabs
- Keyboard navigation: Esc to close Modal, Tab trapping
- Focus management on open/close

## Scripts

- `npm run build` – build library (ES + CJS + d.ts)
- `npm run storybook` – run Storybook locally
- `npm run build-storybook` – static Storybook build
- `npm run lint` – lint with eslint + jsx-a11y
- `npm run format` – format with Prettier

## Development

```bash
npm i
npm run storybook
```

## Publishing

1. Update version in `package.json`
2. Ensure you are logged in: `npm login`
3. Build: `npm run build`
4. Publish: `npm publish --access public`