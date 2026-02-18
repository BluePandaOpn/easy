# Guide: DOM and Events

This guide shows common UI patterns with `easy.js`.

## Build UI with `el` + `add`

```js
import { el, add } from './easy.js';

const card = el('div', { className: 'card' }, { padding: '12px' });
add(card, el('h2', { textContent: 'Product' }));
add(card, el('p', { textContent: 'Simple and clean.' }));
add(document.body, card);
```

## Render quick HTML

```js
import { render } from './easy.js';

render('#app', `
  <h1>Dashboard</h1>
  <p>Welcome back.</p>
`);
```

## Toggle menu state

```js
import { onClick, toggleClass } from './easy.js';

onClick('#menu-btn', () => {
  toggleClass('#mobile-menu', 'open');
});
```

## Delegate list item clicks

Use this when items are created later.

```js
import { delegate } from './easy.js';

delegate('#todo-list', '.todo-item', 'click', (e) => {
  console.log('Clicked:', e.target.textContent);
});
```

## Remove event listener

```js
import { on } from './easy.js';

const offResize = on(window, 'resize', () => {
  console.log('resized');
});

// later
offResize();
```
