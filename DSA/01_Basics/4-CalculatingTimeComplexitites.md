
# Rules for Calculating Time Complexity

### Rule 1: Ignore Constant Operations

```javascript
function example(n) {
    console.log("Hello");
    console.log("World");
    console.log(n);
}
```

There are three constant operations.

**Complexity: O(1)**

### Rule 2: Ignore Constant Multipliers

```javascript
function example(n) {
    for (let i = 0; i < n; i++) {
        console.log(i);
    }

    for (let i = 0; i < n; i++) {
        console.log(i);
    }
}
```

Total operations = n + n = 2n.

Ignore the constant multiplier.

**Complexity: O(n)**

### Rule 3: Different Loops Are Added

```javascript
function example(n) {
    for (let i = 0; i < n; i++) {
        console.log(i);
    }

    for (let j = 0; j < n; j++) {
        console.log(j);
    }
}
```

Total operations = n + n = 2n.

**Complexity: O(n)**

### Rule 4: Nested Loops Are Multiplied

```javascript
function example(n) {
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            console.log(i, j);
        }
    }
}
```

Total operations = n × n = n².

**Complexity: O(n²)**

### Rule 5: Different Input Sizes

```javascript
function example(a, b) {
    for (let i = 0; i < a; i++) {
        console.log(i);
    }

    for (let j = 0; j < b; j++) {
        console.log(j);
    }
}
```

The first loop executes `a` times.

The second loop executes `b` times.

Total = a + b.

**Complexity: O(a + b) -> O(n)**

Do not assume that different input variables have the same size.

### Rule 6: Nested Loops with Different Input Sizes

```javascript
function example(a, b) {
    for (let i = 0; i < a; i++) {
        for (let j = 0; j < b; j++) {
            console.log(i, j);
        }
    }
}
```

The outer loop executes `a` times.

The inner loop executes `b` times.

Total = a × b.

**Complexity: O(a × b) -> O(n^2)**

### Rule 7: A Loop That Doubles Its Variable

```javascript
function example(n) {
    for (let i = 1; i < n; i *= 2) {
        console.log(i);
    }
}
```

The value of `i` doubles after every iteration.

For example: 1, 2, 4, 8, 16, 32...

**Complexity: O(log n)**

### Rule 8: A Loop That Halves Its Variable

```javascript
function example(n) {
    while (n > 1) {
        n = Math.floor(n / 2);
    }
}
```

The value of `n` gets divided by 2 in every iteration.

**Complexity: O(log n)**
---

# Practice Questions

### Beginner Level

**Q1.**

```javascript
function example(n) {
    console.log(n);
}
```

**Q2.**

```javascript
function example(n) {
    for (let i = 0; i < n; i++) {
        console.log(i);
    }
}
```

**Q3.**

```javascript
function example(n) {
    for (let i = 0; i < n; i++) {
        console.log(i);
    }

    for (let j = 0; j < n; j++) {
        console.log(j);
    }
}
```

**Q4.**

```javascript
function example(n) {
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            console.log(i, j);
        }
    }
}
```

### Intermediate Level

**Q5.**

```javascript
function example(n) {
    for (let i = 1; i < n; i *= 2) {
        console.log(i);
    }
}
```

**Q6.**

```javascript
function example(a, b) {
    for (let i = 0; i < a; i++) {
        console.log(i);
    }

    for (let j = 0; j < b; j++) {
        console.log(j);
    }
}
```

**Q7.**

```javascript
function example(n) {
    for (let i = 0; i < n; i++) {
        for (let j = 1; j < n; j *= 2) {
            console.log(i, j);
        }
    }
}
```

**Q8.**

```javascript
function example(n) {
    for (let i = 0; i < n; i++) {
        console.log(i);
    }

    for (let j = 0; j < n; j++) {
        for (let k = 0; k < n; k++) {
            console.log(j, k);
        }
    }
}
```

---