# Guide: Data Utilities

## Check value types

```js
import { is, typeOf } from './easy.js';

is.str('hello');      // true
is.num(42);           // true
typeOf(new Date());   // 'date'
```

## Deep clone and merge

```js
import { clone, merge } from './easy.js';

const original = { profile: { name: 'Ana' } };
const copy = clone(original);

const config = merge(
  { api: { timeout: 1000 } },
  { api: { retries: 2 } }
);
```

## Work with arrays

```js
import { groupBy, sortBy, unique } from './easy.js';

const users = [
  { id: 1, role: 'admin', score: 20 },
  { id: 2, role: 'user', score: 10 },
  { id: 1, role: 'admin', score: 20 }
];

const grouped = groupBy(users, 'role');
const sorted = sortBy(users, 'score', 'desc');
const dedup = unique(users, 'id');
```

## Get and set nested fields

```js
import { get, set } from './easy.js';

const state = {};
set(state, 'session.user.name', 'Sam');

const name = get(state, 'session.user.name', 'Guest');
```

## Error result pattern

```js
import { tryCatch, resultWithError } from './easy.js';

const parsed = tryCatch(() => JSON.parse('{"ok": true}'));
if (parsed.ok) {
  console.log(parsed.data.ok);
}

const custom = resultWithError({ id: 1 }, null);
console.log(custom.ok); // true
```

## String tools

```js
import { format, re } from './easy.js';

const msg = format('Hello {name}', { name: 'Dev' });
const onlyDigits = re`^\d+$`;
console.log(onlyDigits.test('123')); // true
```
