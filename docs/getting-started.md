# Getting Started

## 1. Add `easy.js`

Put `easy.js` inside your project, for example:

```text
src/
  easy.js
  main.js
```

## 2. Import what you need

```js
import EZ, { $, onClick, loadJSON } from './easy.js';
```

You can use:

- Named imports for specific tools
- Default import (`EZ`) for one object with all tools

## 3. First page example

```html
<h1 id="title">My App</h1>
<button id="load">Load users</button>
<ul id="list"></ul>
```

```js
import { $, onClick, loadJSON, add, el, print } from './easy.js';

onClick('#load', async () => {
  const list = $('#list');
  if (!list) return;

  list.innerHTML = '';
  const users = await loadJSON('/api/users');

  users.forEach((user) => {
    add(list, el('li', { textContent: user.name }));
  });

  print('Loaded users:', users.length);
});
```

## 4. Enable debug logs

```js
import { setup } from './easy.js';
setup({ debug: true });
```

## 5. Browser scope

`easy.js` expects browser APIs:

- `window`
- `document`
- `fetch`
- `localStorage`

If you run on Node.js, some functions will not work without polyfills.
