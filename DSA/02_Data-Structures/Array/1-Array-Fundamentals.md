## 1. What is an Array?

> An Array is a linear data structure that stores multiple elements in a sequential order. Each element in an array is identified by a numerical position called an index.

For example:

```
const numbers: number[] = [10, 20, 30, 40, 50];
```

Visual representation:

![alt text](Array.png)

Here:

- `10` is stored at index `0`.
- `20` is stored at index `1`.
- `30` is stored at index `2`.
- `40` is stored at index `3`.
- `50` is stored at index `4`.

> Important: Array indexing starts from `0`, not `1`.

We can access individual elements using their index.

```js
const numbers: number[] = [10, 20, 30, 40, 50];

console.log(numbers[0]); // 10
console.log(numbers[2]); // 30
console.log(numbers[4]); // 50
```

## 2. Characteristics of Arrays

1. **Ordered**

Elements maintain a specific sequence.

```
const arr = [10, 20, 30];
```

The order is `10 → 20 → 30`.

2. **Indexed**

Every element has an index starting from zero.

3. **Mutable**

You can modify an existing element.

```
const arr = [10, 20, 30];

arr[1] = 100;

console.log(arr); // [10, 100, 30]
```

4. **Duplicate Elements**

Arrays allow duplicate values.

```
const arr = [10, 20, 10, 30, 20];
```

5. **Dynamic Size in TypeScript**

JavaScript arrays can grow or shrink dynamically.

```
const arr: number[] = [10, 20];

arr.push(30);
arr.push(40);

console.log(arr); // [10, 20, 30, 40]
```

Note: This describes JavaScript's array behavior. Traditional arrays in languages such as C often have a fixed size.