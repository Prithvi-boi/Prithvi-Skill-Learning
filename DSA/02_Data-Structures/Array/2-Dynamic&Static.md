# Dynamic Array Languages List

| Dynamic Arrays | Static Arrays |
|---|---|
| JavaScript – `Array` | C – Built-in Arrays |
| TypeScript – `Array`, `T[]` | Java – Built-in Arrays |
| Python – `List` | C++ – Built-in Arrays, `std::array` |
| Java – `ArrayList` | C# – Built-in Arrays |
| C++ – `std::vector` | Go – Built-in Arrays |
| C# – `List<T>` | Rust – `[T; N]` |
| Go – `Slice` | Kotlin – Built-in Arrays |
| Rust – `Vec<T>` | Dart – Fixed-length Lists |
| Kotlin – `ArrayList` | |
| Swift – `Array` | |
| PHP – `Array` | |
| Ruby – `Array` | |

---

# InDepth Video

<a href="https://www.youtube.com/watch?v=jzJlq35dQII">
  <img src="https://img.youtube.com/vi/jzJlq35dQII/hqdefault.jpg" width="400">
</a>


# Types of Arrays

## 1. What are Dynamic Arrays?

A **Dynamic Array** is an array whose size can change during program execution.

- You can add new elements.
- You can remove elements.
- The array can automatically resize when needed.
- Its size does not need to be decided beforehand.

**Examples:** JavaScript Arrays, Python Lists, Java ArrayLists, C++ Vectors.

```javascript
let numbers = [10, 20, 30];

numbers.push(40); // Adding an element
numbers.pop();    // Removing an element

console.log(numbers);
```

## 2. What are Static Arrays?

A **Static (Fixed-Size) Array** has a size that cannot be changed after its creation.

- The size is fixed.
- You can modify existing elements.
- You cannot directly increase or decrease its capacity.
- Creating a larger array requires creating a new array.

**Examples:** C arrays, C++ built-in arrays, Java arrays.

```c
int numbers[3] = {10, 20, 30};

numbers[0] = 50; // Modifying an element

// Cannot directly resize this array.
```

