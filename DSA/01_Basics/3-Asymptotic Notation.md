
# Asymptotic Notations

Asymptotic notation is a way to representing the time or space complexity of an algorithm, as the input size grows. 

It focuses on the dominant terms and ignores constant factors and lower-order terms, providing a simplified and generalized way to compare the efficiency of different algorithms. 

Common notations include 
- Big O (upper bound)
- Big Omega (lower bound)
- Big Theta (tight bound)

## dominant terms 
![Degree Priorty](../src/DegreePriorty.png)

# Big O Notations

![BigOChart](../src/BigOChart.png)

Big O notation describes the upper-bound growth rate of an algorithm's resource usage.

It helps us compare algorithms without depending on:
- Computer speed
- Processor performance
- Programming language
- Exact execution time

For example:

```javascript
function example(n) {
    console.log("Hello"); // ---> 1

    for (let i = 0; i < n; i++) { // ---> n
        console.log(i);
    }
}
```

There are:
- 1 constant operation.
- n loop iterations.

Total operations = `n + 1`

Complexity = `O(n + 1)`

After removing constants and lower-order terms:

**Final Complexity = O(n)**

## Best Case, Average Case and Worst Case

An algorithm can perform differently depending on the input.

Example: Linear Search

```javascript
const arr = [10, 20, 30, 40, 50];
```

| Case | Situation | Complexity |
|---|---|---|
| Best Case | Target is the first element | O(1) |
| Average Case | Target is somewhere in the array | O(n) |
| Worst Case | Target is last or absent | O(n) |

**Best Case:** The minimum operations required for a favourable input.
**Average Case:** The expected operations over a distribution of inputs.
**Worst Case:** The maximum operations required for any input of a given size.


---

# Common Runtimes

### A. O(1) - Constant Time
The number of operations does not grow with the input size.

Example: Accessing an array element.

```javascript
function getElement(arr) {
    return arr[0];
}

console.log(getElement([10, 20, 30, 40]));
```

Regardless of the array size, we access only one element.
**Time Complexity: O(1)**

---

### B. O(n) - Linear Time

The number of operations grows proportionally with the input size.

Example 1: Iterating through an array.

```javascript
function printArray(arr) {
    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);
    }
}
```

If the array contains `n` elements, the loop executes `n` times.

**Time Complexity: O(n)**

---

### C. O(log n) - Logarithmic Time

The input size is reduced by a constant factor during each iteration.

A common example is Binary Search.

Example: Binary Search

![Binary Search](../src/BinarySearchExample.png)

Each iteration eliminates approximately half of the remaining elements.

For example:

| Input Size | Maximum Iterations (approximately) |
|---|---:|
| 8 | 3 |
| 16 | 4 |
| 32 | 5 |
| 64 | 6 |
| 1024 | 10 |

**Time Complexity: O(log n)**

---

### D. O(n log n) - Linearithmic Time

This complexity commonly appears in efficient sorting algorithms.

It usually occurs when an algorithm performs logarithmic levels of work, with linear work at each level.

Example: Merge Sort

Merge Sort:
1. Divides the array into smaller halves.
2. Continues dividing until individual elements remain.
3. Merges the elements in sorted order.

There are approximately `log n` levels of division and `n` work per level.

**Time Complexity: O(n log n)**

---

### E. O(n²) - Quadratic Time

Usually occurs when we have two nested loops, each depending on the input size.

Example 1: Nested loops.

```javascript
function printPairs(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length; j++) {
            console.log(arr[i], arr[j]);
        }
    }
}
```

If `n = 5`:

- Outer loop executes 5 times.
- Inner loop executes 5 times for every outer iteration.
- Total operations = 5 × 5 = 25.

If `n = 100`:

Total operations = 100 × 100 = 10,000.

**Time Complexity: O(n²)**
---

### F. O(n³) - Cubic Time

Usually occurs when there are three nested loops, each depending on the input size.

Example:

```javascript
function printTriplets(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length; j++) {
            for (let k = 0; k < arr.length; k++) {
                console.log(arr[i], arr[j], arr[k]);
            }
        }
    }
}
```

If `n = 5`:

Total operations = 5 × 5 × 5 = 125.

If `n = 10`:

Total operations = 10 × 10 × 10 = 1000.

**Time Complexity: O(n³)**

---

### G. O(2ⁿ) - Exponential Time

The number of operations approximately doubles whenever the input size increases by one.

A common example is the recursive Fibonacci algorithm.

```javascript
function fibonacci(n) {
    if (n <= 1) {
        return n;
    }

    return fibonacci(n - 1) + fibonacci(n - 2);
}
```

The function calls itself twice for most non-base cases.

This creates a growing recursion tree.

**Time Complexity: O(2ⁿ)**

Note: The tighter bound for this particular implementation is O(φⁿ), where φ is the golden ratio (approximately 1.618). O(2ⁿ) is a commonly used upper-bound simplification.

---

### H. O(n!) - Factorial Time

Factorial complexity commonly occurs when generating all possible permutations of a collection.

Example:
For an array of `n` distinct elements, there are `n!` possible permutations.

For example:

| Elements | Permutations |
|---|---:|
| 1 | 1 |
| 2 | 2 |
| 3 | 6 |
| 4 | 24 |
| 5 | 120 |
| 6 | 720 |

**Time Complexity: O(n × n!)** for this particular implementation, due to the additional copying and array operations. Generating the permutations itself requires factorial growth.

---
