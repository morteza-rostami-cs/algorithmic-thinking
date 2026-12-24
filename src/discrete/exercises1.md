# chapter 1 exercises

## **Chapter 1 — Exercise Set 1.1**

### **Test Yourself**

1. Explain what a universal statement means.

```text
// when we state a property that works for any element in a given set of elements

eg: every even number is divisible by 2

- prop. = divisible by 2
- set = all even numbers
```

2. Explain what a conditional statement means.

```text
// when we have, if--then, so, if a true, then b

eg:
if: 4 is even
then: 4 is divisible by 2

if the first thing hold, then the second thing is true
```

3. Explain what an existential statement means.

```text
// we assert at least one thing of something exists

eg: there is an even number, divisible by 2
```

### **Exercises 1–6: Rewrite statements using variables**

**1. Real number whose square is −1**

```text
x^2 = -1

let n be base
let r be result of square

for all real numbers n, if n^2, such that: n < 0 or n > 0 or n == 0, then, r >= 0

a. Rewrite the question using a real number variable $\\(x\\)$.

// answer:
is there a real number x such that: x^2 = -1
```

b. Rewrite the question using the phrase "Does there exist?"

```text
does there exist $(x\in\mathbb{R})$ such that: x^2 = -1

//answer to this is: no
// $(x\in\mathbb{R})$ => means: x element of real numbers
```

**2. Integer with specific remainders**

Find an integer that:

# both these conditions must be true:

- Leaves remainder 2 when divided by 5.
- Leaves remainder 3 when divided by 6.

a. Rewrite the question using an integer variable $\\(n\\)$.

```text
is there an integer n such that:
n mod 5 = 2 and n mode 6 = 3
```

b. Rewrite the question using the phrase "Does there exist?"

```text
Does there exist an integer $(n)$ such that, when divided by 5, it leaves remainder 2, and when divided by 6, it leaves remainder 3?
```

**3. A real number between two real numbers**

a. Rewrite the statement using real number variables $\\(a\\)$, $(b\\)$, and $\\(c\\)$.

```text
let a be start
let b be end
let c be the value in between

// for any two real numbers a and b,
// there exist a real number c
// such that: a < c < b

// in case b is smaller than a
// we can also use, min(a,b) < c < max(a, b)

# the math statement:
$$[
\forall a,b\in\mathbb{R},\ \exists c\in\mathbb{R}
\text{ such that } a<c<b
]$$
```

b. Rewrite the statement using the phrase "For any two real numbers."

```text
we done this above!
```

**4. A greater real number**

a. Rewrite the statement using real number variables $\\(r\\)$ and $\\(s\\)$.

```text
for a real number r, there is a real number s, such that: s > r
```

b. Rewrite the statement using the phrase "For any real number."

```text
for any real number r, there exists a real number s, such that s > r
```

**5. Reciprocal of a positive real number**

```text

# some initial notes:
- reciprocal: 5 flip it, 1/5

```

a. Rewrite the statement using a real number variable $\\(r\\)$.

```text
for any positive real number r, there is a real number s, such that s=1/r
```

b. Rewrite it as a conditional statement using $\\(r\\)$.

```text
if: r is a positive real number, then: r has positive real number reciprocal s, such that: s = 1/r
```

c. Rewrite it as an if-then statement.

```text
if: r is a positive real number
then: r has a positive real number reciprocal s, such that: s = 1/r

# actual math notation
$$
[
\forall r\in\mathbb{R}^{+},\ \exists s\in\mathbb{R}
\text{ such that }s=\frac{1}{r}
]
$$
```

**6. Cube root of a negative real number**

```text

# cube
-r^3

# cube root
cube_root(-r)

-2*-2*-2= -8
// so, cube root of -8 = -2
// cube of negative = negative

```

a. Rewrite the statement using a real number variable $\\(s\\)$.

```text

let s be any negative real number
let c be any negative real number

# once, we declare s as any negative number
# we can not say -s
# this reverses the sign, so if s=-5, then: -s = -(-5) =+5
# same thing for any variable like, c

for any negative real number s,
there is a negative real number c,
such that:
$$[
\sqrt[3]{s}=c
]$$
```

j
b. Rewrite it as a conditional statement using $\\(s\\)$.

```text
if, s is a negative real number
there is a negative real number c
then: cube_root(s) = c
```

c. Rewrite it as an if-then statement.

```text
if, s is a negative real number
there is a negative real number c
then, cube_root(s) = c
```

### **Exercises 7–13**

**7. Rewrite in ordinary English and determine whether each statement is true or false.**

a. There are real numbers $\\(u\\)$ and $\\(v\\)$ such that:

$$
[ u+v<u-v \\]
$$

```text
there are real numbers u and v,
such that, u plus v (is less than) u minus v

// basically we are saying there are values for u and v, that makes this inequality true

if, inequality solved: we get: v < 0

so, if v < 0 => it is true
else, v >= 0 => false

v = -2, u = 2
2 + -2 < 2 - (-2) = 0 < 4

so, overall, statement is true

```

b. There is a real number $\\(x\\)$ such that:

$[ x^2<x \\]$

```text
there is at least one real number x,
such that, x^2 < x

# if we solve it, we get a solution range, 0 < x < 1

if i pug in a value within that range:
x= 0.5

(0.5)^2 < 0.5
0.25 < 0.5 => so, the statement can be true

```

c. For every positive integer $(n\\)$:

$[ n^2\geq n \\]$

```text

# let n be every positive integer

# universal: (true about all positive integers)
// for every positive integer n,
// square of n, is equal or greater than n

// this is true

1^2 = 1
2^2 = 4

```

d. For every pair of real numbers $(a\\)$ and $(b\\)$:

$[ |a+b|\leq |a|+|b| \\]$

```text

// for every real numbers a and b
// abs(a+b) <= abs(a) + abs(b)

# some example
a=-2
b=4
|-2 + 4| <= |-2| + |4|

2 <= 6

this works, cause: inside || might be a negative, but on the other side, absolute value, makes negative to positive

but, is it true about every pair of real numbers, a and b

a=2 and b=4
yes, cause, 2+4 <= 2+4 => 6 = 6
so, their equal

```

<!-- =============================== -->

**8. Squares and their sides**

Rewrite the statement "Every square has four sides" in five different ways, following parts (a)–(e) of the exercise.

```text
. All squares have four sides.

b. Every square is an object with four sides.

c. If an object is a square, then it has four sides.

d. If $(J)$ is a square, then $(J)$ has four sides.

e. For all squares $(J)$, $(J)$ has four sides.
```

**9. Quadratic equations**

Rewrite the statement "Every quadratic equation has at most two real solutions" in five different ways, following parts (a)–(e).

```text
a. All quadratic equations have at most two real solutions.

b. Every quadratic equation has at most two real solutions.

c. If an equation is quadratic, then it has at most two real solutions.

d. If $(E)$ is a quadratic equation, then $(E)$ has at most two real solutions.

e. For all quadratic equations $(E)$, $(E)$ has at most two real solutions.
```

**10. Reciprocals**

Rewrite the statement "Every nonzero real number has a reciprocal" in three different ways, following parts (a)–(c).

```text
a. All nonzero real numbers have reciprocals.

b. For all nonzero real numbers $(r)$, there is a real number $(s)$ that is a reciprocal of $(r)$.

c. For all nonzero real numbers $(r)$, there is a real number $(s)$ such that:
$$[
rs=1
]$$
```

**11. Positive square roots**

Rewrite the statement "Every positive number has a positive square root" in three different ways, following parts (a)–(c).

```text
. All positive numbers have positive square roots.

b. For any positive number $(e)$, there is a positive real number $(r)$ that is a square root of $(e)$.

c. For all positive real numbers $(e)$, there is a positive real number $(r)$ such that:
$$
r^2=e
$$
```

**12. Multiplication identity**

Express the following statement in three different ways:

There is a real number that, when multiplied by any real number, leaves that number unchanged.

```text

1. there is at least one real number r, for every real number n, such that: r * n = n
2. if: n is any real number, then for each n exists a real number r (namely 1), such that n * r = n
3. every real number has at least a real number 1, that we can multiply n by 1 and get n (itself)

```

**13. Multiplication by zero**

Express the following statement in three different ways:

There is a real number that, when multiplied by any real number, produces zero.

```text

4 * 0 = 0

# existential
# universal

- there is something (real number zero)
- then, we establish a relation, between zero and all real numbers

let r = 0
let n = any real number

1.
- there is a real number r (zero)
- and works for any real number n
- such that, n * r = 0

2.
- if, n is any real number
- then there is a r (zero) for each n
- such that, n * r = 0

3.
- for all real numbers n
- we can multiply any n with zero
- and get back zero

```
