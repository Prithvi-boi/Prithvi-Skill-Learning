# Basic Array Operations in TypeScript

Arrays allow us to store multiple values in a single variable. We can perform different operations to manipulate and manage these values.

Let's use the following array for our examples:

```ts
let numbers: number[] = [10, 20, 30, 40, 50];
```

---

## 1. Traversing an Array

**Traversing** means visiting each element of an array one by one.

There are multiple ways to traverse an array in TypeScript.

### Using a `for` Loop

```ts
let numbers: number[] = [10, 20, 30, 40, 50];

for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}
```

### Using a `for...of` Loop

```ts
for (let num of numbers) {
    console.log(num);
}
```

### Using `forEach()`

```ts
numbers.forEach((num) => {
    console.log(num);
});
```

**When to use:**
- `for`: When you need the index or want more control over iteration.
- `for...of`: When you only need the elements.
- `forEach()`: When you want to execute a function for every element.

---

## 2. Inserting Elements

**Inserting** means adding new elements to an existing array.

### `push()`

Adds an element to the end of an array.

```ts
let numbers: number[] = [10, 20, 30];

numbers.push(40);

console.log(numbers);
// [10, 20, 30, 40]
```

### `unshift()`

Adds an element to the beginning of an array.

```ts
numbers.unshift(5);

console.log(numbers);
// [5, 10, 20, 30, 40]
```

### `splice()`

Adds elements at a specific index.

Syntax:

```ts
array.splice(startIndex, deleteCount, item1, item2);
```

Example:

```ts
let numbers: number[] = [10, 20, 40, 50];

numbers.splice(2, 0, 30);

console.log(numbers);
// [10, 20, 30, 40, 50]
```

Here:
- `2` = Index where we want to insert.
- `0` = Number of elements to delete.
- `30` = Element to insert.

---

## 3. Deleting Elements

**Deleting** means removing elements from an array.

### `pop()`

Removes the last element.

```ts
let numbers: number[] = [10, 20, 30, 40];

numbers.pop();

console.log(numbers);
// [10, 20, 30]
```

### `shift()`

Removes the first element.

```ts
numbers.shift();

console.log(numbers);
// [20, 30]
```

### `splice()`

Removes elements from a specific index.

```ts
let numbers: number[] = [10, 20, 30, 40, 50];

numbers.splice(1, 2);

console.log(numbers);
// [10, 40, 50]
```

Here:
- `1` = Starting index.
- `2` = Number of elements to delete.

**Important:** `splice()` modifies the original array.

---

## 4. Updating Elements

**Updating** means changing the value of an existing element using its index.

```ts
let numbers: number[] = [10, 20, 30, 40];

numbers[2] = 100;

console.log(numbers);
// [10, 20, 100, 40]
```

Here, we updated the element at index `2` from `30` to `100`.

### Updating Multiple Elements

We can use a loop to update multiple elements.

```ts
let numbers: number[] = [10, 20, 30, 40];

for (let i = 0; i < numbers.length; i++) {
    numbers[i] = numbers[i] * 2;
}

console.log(numbers);
// [20, 40, 60, 80]
```

---

## 5. Searching Elements

**Searching** means finding whether an element exists in an array and, in some cases, finding its position.

### `includes()`

Checks whether an element exists. Returns a boolean.

```ts
let numbers: number[] = [10, 20, 30, 40];

console.log(numbers.includes(30));
// true

console.log(numbers.includes(50));
// false
```

### `indexOf()`

Returns the index of the first occurrence of an element. Returns `-1` if not found.

```ts
console.log(numbers.indexOf(30));
// 2

console.log(numbers.indexOf(50));
// -1
```

### `find()`

Returns the first element that satisfies a given condition.

```ts
let numbers: number[] = [10, 15, 20, 25, 30];

let result = numbers.find((num) => num > 20);

console.log(result);
// 25
```

### `findIndex()`

Returns the index of the first element that satisfies a condition.

```ts
let index = numbers.findIndex((num) => num > 20);

console.log(index);
// 3
```

---

## 6. Copying Arrays

**Copying** means creating another array containing the elements of an existing array.

### Using the Spread Operator (`...`)

```ts
let original: number[] = [10, 20, 30];

let copied: number[] = [...original];

console.log(copied);
// [10, 20, 30]
```

### Using `slice()`

```ts
let copied: number[] = original.slice();

console.log(copied);
// [10, 20, 30]
```

### Reference Copy vs Actual Copy

**Reference Copy:**

```ts
let original: number[] = [10, 20, 30];

let copied = original;

copied[0] = 100;

console.log(original);
// [100, 20, 30]
```

Both variables point to the same array in memory.

**Actual Copy (Shallow Copy):**

```ts
let original: number[] = [10, 20, 30];

let copied = [...original];

copied[0] = 100;

console.log(original);
// [10, 20, 30]

console.log(copied);
// [100, 20, 30]
```

A shallow copy creates a new array, but nested objects inside it are still shared references.

---

## 7. Merging Arrays

**Merging** means combining two or more arrays into a single array.

### Using the Spread Operator (`...`)

```ts
let arr1: number[] = [10, 20, 30];
let arr2: number[] = [40, 50, 60];

let merged: number[] = [...arr1, ...arr2];

console.log(merged);
// [10, 20, 30, 40, 50, 60]
```

### Using `concat()`

```ts
let merged: number[] = arr1.concat(arr2);

console.log(merged);
// [10, 20, 30, 40, 50, 60]
```

Both methods create a new array without modifying the original arrays.

---

## 8. Quick Table

| Operation | Method | Purpose |
|---|---|---|
| Traversing | `for`, `for...of`, `forEach()` | Visit every element |
| Inserting | `push()` | Add at the end |
| Inserting | `unshift()` | Add at the beginning |
| Inserting | `splice()` | Add at a specific index |
| Deleting | `pop()` | Remove from the end |
| Deleting | `shift()` | Remove from the beginning |
| Deleting | `splice()` | Remove from a specific index |
| Updating | `array[index] = value` | Change an element |
| Searching | `includes()` | Check if an element exists |
| Searching | `indexOf()` | Find an element's index |
| Searching | `find()` | Find an element using a condition |
| Searching | `findIndex()` | Find an index using a condition |
| Copying | Spread (`...`) | Create a shallow copy |
| Copying | `slice()` | Create a shallow copy |
| Merging | Spread (`...`) | Combine arrays |
| Merging | `concat()` | Combine arrays |

---
