Global popup utilities using React's useSyncExternalStore

Usage (example):

1. Mount the UI container once near the app root (e.g. in `App` or root layout):

```tsx
import { GlobalPopup } from 'lib/popup'

function App() {
  return (
    <>
      <YourApp />
      <GlobalPopup />
    </>
  )
}
```

2. Open/hide the popup from anywhere:

```ts
import { showPopup, hidePopup } from 'lib/popup';

showPopup(<div>hello</div>);
// or
hidePopup();
```

3. Or use the hook inside components to access current state and actions:

```tsx
import { useGlobalPopup } from 'lib/popup'

function Example() {
  const { isOpen, show, hide } = useGlobalPopup()
  return null
}
```

Notes:

- This implementation keeps minimal styling and renders into document.body using a portal.
- It relies on `useSyncExternalStore` for subscription semantics so multiple components stay in sync.
