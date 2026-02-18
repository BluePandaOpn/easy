# API Reference

This file documents all public exports from `easy.js`.

## Basic Utilities

### `print(...msgs): void`
Writes one or more values to the console.

```js
print('Hello');
print('User:', user, 'Age:', 25);
```

### `ask(message, defaultValue = ''): string | null`
Shows a browser prompt and returns user input.

```js
const name = ask('Your name?');
const age = ask('Age?', '18');
```

### `safe(value, fallback = null): any`
Returns `fallback` when `value` is `null` or `undefined`.

```js
const count = safe(items?.length, 0);
```

### `alert(message): void`
Shows a browser alert.

```js
alert('Saved successfully');
```

### `confirm(message): boolean`
Shows a browser confirm dialog.

```js
if (confirm('Delete item?')) {
  // continue
}
```

## DOM Utilities

### `$(selector, context = document): HTMLElement | null`
Finds the first matching element.

```js
const button = $('#save-btn');
```

### `$$(selector, context = document): HTMLElement[]`
Finds all matching elements as an array.

```js
const cards = $$('.card');
```

### `el(tag, props = {}, styles = {}): HTMLElement`
Creates an element, applies properties and styles.

```js
const box = el('div', { className: 'box', textContent: 'Hi' }, { color: 'red' });
```

### `add(parent, child): Node`
Appends an element or text to `parent`.

```js
add(document.body, 'Simple text');
add(document.body, el('p', { textContent: 'Paragraph' }));
```

### `addAll(parent, ...children): HTMLElement`
Appends multiple children in one call.

```js
addAll(list, el('li', { textContent: 'A' }), el('li', { textContent: 'B' }));
```

### `remove(elementOrSelector): boolean`
Removes an element from DOM.

```js
remove('#temp-banner');
```

### `empty(elementOrSelector): boolean`
Clears `innerHTML` of an element.

```js
empty('#results');
```

### `render(targetOrSelector, html): boolean`
Sets `innerHTML` directly.

```js
render('#app', '<h1>Hello</h1>');
```

## Class Helpers

### `addClass(elementOrSelector, ...classes): boolean`
Adds one or more classes.

```js
addClass('#btn', 'btn', 'btn-primary');
```

### `removeClass(elementOrSelector, ...classes): boolean`
Removes one or more classes.

```js
removeClass('#btn', 'disabled');
```

### `toggleClass(elementOrSelector, className): boolean`
Toggles a class and returns current state.

```js
toggleClass('#menu', 'open');
```

### `hasClass(elementOrSelector, className): boolean`
Checks whether class exists.

```js
if (hasClass('#menu', 'open')) {
  // menu is open
}
```

## Event Helpers

### `on(targetOrSelector, event, handler, options = {}): () => void`
Adds an event listener and returns an unsubscribe function.

```js
const off = on('#save', 'click', () => print('saved'));
off();
```

### `onClick(targetOrSelector, handler): () => void`
Shortcut for click events.

```js
onClick('#save', () => print('clicked'));
```

### `once(targetOrSelector, event, handler): () => void`
Runs handler only once.

```js
once('#start', 'click', () => print('first click only'));
```

### `onAll(targetOrSelector, events): Array<() => void>`
Registers many events at once.

```js
onAll('#input', {
  focus: () => print('focus'),
  blur: () => print('blur')
});
```

### `delegate(parentOrSelector, selector, event, handler): () => void`
Event delegation for dynamic child elements.

```js
delegate('#list', '.item', 'click', (e) => print(e.target.textContent));
```

## Async Helpers

### `attempt(fnOrPromise): Promise<[any, Error | null]>`
Runs async code and returns `[result, error]`.

```js
const [data, error] = await attempt(() => loadJSON('/api/users'));
if (error) print(error.message);
```

### `loadJSON(url, options = {}): Promise<any>`
Fetches JSON and throws on HTTP errors.

```js
const users = await loadJSON('/api/users');
```

### `loadAllJSON(urls): Promise<any[]>`
Loads many JSON URLs in parallel.

```js
const [users, posts] = await loadAllJSON(['/api/users', '/api/posts']);
```

### `wait(ms): Promise<void>`
Async delay.

```js
await wait(300);
```

## Storage Helpers

### `save(key, value): boolean`
Stores JSON-serializable value in `localStorage`.

```js
save('user', { name: 'Ana' });
```

### `read(key, defaultValue = null): any`
Reads value from `localStorage` and parses JSON.

```js
const user = read('user', { name: 'Guest' });
```

### `removeStorage(key): boolean`
Removes one key from `localStorage`.

```js
removeStorage('token');
```

### `clearStorage(): boolean`
Clears full `localStorage`.

```js
clearStorage();
```

## Type and Value Helpers

### `is`
Type-check object with these methods:

- `is.str(v)`
- `is.num(v)`
- `is.fn(v)`
- `is.arr(v)`
- `is.obj(v)`
- `is.bool(v)`
- `is.nil(v)`
- `is.exists(v)`
- `is.promise(v)`
- `is.date(v)`

```js
is.str('x');        // true
is.arr([1, 2]);     // true
is.nil(undefined);  // true
```

### `typeOf(value): string`
Returns richer type labels like `array`, `null`, `date`, `regexp`.

```js
typeOf([]);         // 'array'
typeOf(null);       // 'null'
```

### `clone(obj): any`
Deep clone for plain objects, arrays, dates, and regex.

```js
const copy = clone(original);
```

### `merge(...objects): object`
Deep merge for plain objects.

```js
const config = merge({ theme: 'light' }, { debug: true });
```

### `format(template, values): string`
Replaces `{key}` placeholders.

```js
format('Hello {name}', { name: 'Sam' });
```

### `re(strings, ...values): RegExp`
Template literal helper for regex creation.

```js
const digits = re`^\d+$`;
```

## Array and Object Helpers

### `groupBy(array, keyOrFn): object`
Groups items by property name or callback result.

```js
const byRole = groupBy(users, 'role');
```

### `sortBy(array, key, order = 'asc'): array`
Returns a sorted copy of the array.

```js
const sorted = sortBy(products, 'price', 'desc');
```

### `unique(array, keyOrFn?): array`
Returns array without duplicates.

```js
unique([1, 1, 2, 3]);
unique(users, 'id');
```

### `get(obj, path, defaultValue = null): any`
Gets nested value with dot path.

```js
get(user, 'profile.address.city', 'Unknown');
```

### `set(obj, path, value): object`
Sets nested value with dot path. Missing objects are created.

```js
const obj = {};
set(obj, 'profile.address.city', 'Madrid');
```

## Error Helpers

### `resultWithError(data, error): { data, error, ok }`
Creates a standard result object.

```js
const result = resultWithError(data, null);
```

### `tryCatch(fn): { data, error, ok }`
Runs sync function safely.

```js
const parsed = tryCatch(() => JSON.parse(text));
if (!parsed.ok) print(parsed.error.message);
```

## Config and Version

### `setup(options = {}): void`
Updates library config. Currently supports `debug`.

```js
setup({ debug: true });
```

### `VERSION: string`
Current library version string.

```js
print(VERSION);
```

## Default Export

### `EZ`
Default object that includes all APIs.

```js
import EZ from './easy.js';
EZ.print('hello');
EZ.onClick('#btn', () => EZ.alert('ok'));
```

## Behavior Notes

- `loadJSON` throws when HTTP status is not OK.
- `on` returns a cleanup function; store it if you need to unsubscribe.
- `save` / `read` use `JSON.stringify` and `JSON.parse`.
- `remove` and `empty` accept either selector string or element.
- In current source code, `setup({ debug: true })` prints `easy.js v2.0.0` in the debug message text, while `VERSION` is `0.2.0`.
