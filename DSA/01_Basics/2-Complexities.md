
# Complexities in DSA

#### InDepth Video + Inverview Questions
<a href="https://www.youtube.com/watch?v=PwKv8fOcriM">
  <img src="https://img.youtube.com/vi/PwKv8fOcriM/hqdefault.jpg" width="400">
</a>

Complexity refers to the amount of resources an algorithm requires to solve a problem as the **input size (n)** increases.

Whenever we write an algorithm, we want to understand:
1. How much time will it take to execute? (Time Complexity)
2. How much memory will it consume? (Space Complexity)

These two measurements are called:
- Time Complexity – How the execution time grows with input size.
- Space Complexity – How the memory usage grows with input size.

# Time Complexity 

**Time Complexity** describes how the number of operations performed by an algorithm grows as the input size increases.

It helps us understand how efficient an algorithm is.

For example:

```js
function sum(a, b){
    return a + b
}
```

Input size is fixed and number of operation is only 1 (return the sum)

```js
function printNumbers(arr) {
    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);
    }
}
```

Here the input size grows as the size of array

If the array contains:
- 5 elements → 5 iterations
- 100 elements → 100 iterations
- 1000 elements → 1000 iterations

The number of operations increases with the input size.

Therefore, its Time Complexity is **O(n)**.

Here, `n` represents the input size.

---


# Space Complexity

Space Complexity measures how much additional memory an algorithm requires as the input size increases.

Example 1:
```js
function createArray(n) {
    const arr = [];

    for (let i = 0; i < n; i++) {
        arr.push(i);
    }

    return arr;
}
```

- If n = 5, the function creates an array containing 5 elements.
- If n = 100, it creates an array containing 100 elements.

The additional memory grows with the input size.
Therefore, its Space Complexity is O(n).

Example 2:
```js
function returnSum(arr) {
    const sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    return sum;
}
```

Tts Space Complexity is O(1).
The additional memory does not grows with the input size. 

> Important: Space complexity refers to **auxiliary space** (extra memory used by the algorithm) not the space taken by the input size.