
# Node.js File Handling Packages
| Feature | glob | globby | fs-extra | chokidar |
|---|---|---|---|---|
| Main job | Find files by pattern | Find files by multiple patterns | File and folder operations | Watch files for changes |
| Built-in counterpart | `fs.glob` (newer Node) | `fs.glob` (partial) | `fs` / `fs/promises` | `fs.watch` |
| What it adds | Pattern matching | `!` negation, `.gitignore` support | Copy, move, ensure, empty, JSON helpers | Consistent cross-platform events |
| Runs | Once, returns matches | Once, returns matches | Once per operation | Continuously until closed |
| Key API | `glob()`, `globSync()` | `globby()`, `globbySync()` | `copy()`, `ensureDir()`, `readJson()` | `watch().on()` |
| Changes files | No | No | Yes | No |
| Use when | You need a simple pattern search | You need include and exclude rules | You're building or moving files | You need auto-reload or rebuild |
| Install | `npm i glob` | `npm i globby` | `npm i fs-extra` | `npm i chokidar` |

<br><br>

# 1. glob (Node.js)
## What it is
An npm package that finds file paths matching a pattern.
## Install
```bash
npm install glob
```
## Pattern syntax
| Pattern | Matches |
|---|---|
| `*` | Any characters within one path segment |
| `**` | Zero or more folders |
| `?` | Exactly one character |
| `[abc]` | One character from the set |
| `{js,ts}` | Either alternative |
## Basic usage
```js
import { glob, globSync } from 'glob';
const files = await glob('src/**/*.js'); // async
const same = globSync('src/**/*.js');    // blocks the event loop
```
## Common options
```js
await glob('**/*.js', {
  cwd: 'src',                  // folder to search from
  ignore: ['node_modules/**'], // paths to skip
  nodir: true,                 // files only
  dot: true,                   // include hidden files
  absolute: true               // return full paths
});
```
## Trace
Files on disk:
```
src/index.js
src/style.css
src/utils/date.js
src/.secret.js
```
| Pattern | Result |
|---|---|
| `src/*.js` | `src/index.js` |
| `src/**/*.js` | `src/index.js`, `src/utils/date.js` |
| `src/**/*.{js,css}` | `src/index.js`, `src/style.css`, `src/utils/date.js` |
`src/.secret.js` is skipped because `dot` is `false` by default.
## Gotchas
- Don't rely on result order; call `.sort()` if it matters.
- Use `/` in patterns, even on Windows.
- No matches gives an empty array, not an error.
- Quote patterns in npm scripts so the shell doesn't expand them first.
## Use cases
- Build tools collecting source files
- Test runners finding `*.test.js`
- Bulk rename or cleanup scripts

<br>
<br>

# 2. globby (Node.js)
## What it is
An npm package for finding files with glob patterns, built on `fast-glob`.
## Install
```bash
npm install globby
```
It is ESM only, so use `import`.
## Basic usage
```js
import { globby, globbySync } from 'globby';
const files = await globby('src/**/*.js');
const same = globbySync('src/**/*.js'); // blocks the event loop
```
## Sample files
```
src/index.js
src/index.test.js
src/utils/date.js
```
## Multiple patterns and negation
```js
await globby(['src/**/*.js', '!**/*.test.js']);
// src/index.js, src/utils/date.js
```
## Respect .gitignore
```js
await globby('**/*.js', { gitignore: true });
// skips anything listed in .gitignore
```
## Folder expansion
A folder name is expanded to the files inside it.
```js
await globby('src');
// all three files
await globby('src', { expandDirectories: { extensions: ['js'] } });
// only .js files
```
## Streaming
```js
import { globbyStream } from 'globby';
for await (const file of globbyStream('src/**/*.js')) {
  console.log(file);
}
```
## Common options
| Option | Purpose |
|---|---|
| `cwd` | Folder to search from |
| `ignore` | Patterns to exclude |
| `gitignore` | Apply `.gitignore` rules |
| `dot` | Include hidden files |
| `absolute` | Return full paths |
| `deep` | Limit folder depth |
| `onlyFiles` | Files only (default `true`) |
## glob vs globby
- `glob`: excludes through the `ignore` option.
- `globby`: excludes through `!` patterns or `ignore`, and can read `.gitignore`.

<br>
<br>

# 3. chokidar (Node.js)
## What it is
An npm package that watches files and folders and reports changes.
## Install
```bash
npm install chokidar
```
## Basic usage
```js
import chokidar from 'chokidar';
const watcher = chokidar.watch('src', { ignoreInitial: true });
watcher.on('all', (event, path) => console.log(event, path));
```
## Events
| Event | Fires when |
|---|---|
| `add` | A file is created |
| `change` | A file is modified |
| `unlink` | A file is deleted |
| `addDir` | A folder is created |
| `unlinkDir` | A folder is deleted |
| `ready` | The first scan is done |
| `error` | Watching fails |
## Common options
| Option | Purpose |
|---|---|
| `ignoreInitial` | Skip `add` events for existing files |
| `ignored` | Skip certain paths |
| `depth` | Limit folder depth |
| `awaitWriteFinish` | Wait until a file stops growing |
| `usePolling` | Check repeatedly, useful on network drives |
## Watch only .js files
Since v4, glob patterns are not supported, so filter with a function.
```js
chokidar.watch('src', {
  ignored: (path, stats) => stats?.isFile() && !path.endsWith('.js')
});
```
## Stop watching
```js
await watcher.close();
```
## Trace
| Action | Event |
|---|---|
| Create `src/a.js` | `add src/a.js` |
| Edit and save it | `change src/a.js` |
| Rename it to `b.js` | `unlink src/a.js`, `add src/b.js` |
| Delete `b.js` | `unlink src/b.js` |
## Use cases
- Auto-restarting a dev server
- Rebuilding on save
- Processing files dropped into a folder