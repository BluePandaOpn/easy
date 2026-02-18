# easy.js Documentation

`easy.js` is a small JavaScript helper library for browser apps.
It gives you simple tools for DOM work, events, async tasks, storage, and data utilities.

This documentation uses clear and simple English.

## Documentation Map

- `docs/index.md` - Start here
- `docs/getting-started.md` - Setup, import, first examples
- `docs/api-reference.md` - Full API reference (all functions)
- `docs/guides/dom-events.md` - Practical DOM and event patterns
- `docs/guides/async-storage.md` - Async and localStorage patterns
- `docs/guides/data-utils.md` - Data, objects, arrays, and error helpers

## Quick Start

```js
import EZ, { $, onClick, print } from './easy.js';

const title = $('#title');
if (title) {
  title.textContent = 'Hello easy.js';
}

onClick('#btn', () => print('Clicked'));
```

## Notes

- `easy.js` is designed for browser environments.
- Some functions use browser globals like `document`, `window`, and `localStorage`.
- Enable debug logs with `setup({ debug: true })`.
