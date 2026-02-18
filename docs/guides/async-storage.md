# Guide: Async and Storage

## Safe async with `attempt`

```js
import { attempt, loadJSON } from './easy.js';

const [users, error] = await attempt(() => loadJSON('/api/users'));
if (error) {
  console.error(error.message);
} else {
  console.log(users);
}
```

## Wait between actions

```js
import { wait, print } from './easy.js';

print('Start');
await wait(500);
print('Half second later');
```

## Save API response to localStorage

```js
import { loadJSON, save, read } from './easy.js';

const settings = await loadJSON('/api/settings');
save('settings', settings);

const localSettings = read('settings', { theme: 'light' });
console.log(localSettings.theme);
```

## Reset local data

```js
import { removeStorage, clearStorage } from './easy.js';

removeStorage('token');
// or clear everything
clearStorage();
```

## Tip

Wrap startup fetch code in `attempt` so UI does not crash on network failures.
