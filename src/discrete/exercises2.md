# Test Yourself

**1.** When the elements of a set are given using the set-roster notation, the order in which they are listed **\_\_**.

```text
set roster-notation
{1, 2, 3, ...}

order, does not matter

{1, 2} = {2, 1}
```

**2.** The symbol $\mathbb{R}$ denotes **\_\_**.

```text
all real numbers
```

**3.** The symbol $\mathbb{Z}$ denotes **\_\_**.

```text
all integers
```

**4.** The symbol $\mathbb{Q}$ denotes **\_\_**.

```text
all rational numbers
```

**5.** The notation $\{x \mid P(x)\}$ is read **\_\_**.

```text
this is set builder notation

- let x be elements of some set (here does not say which set)
- all elements x of some set, such that, P(x) is true for all x elements
```

**6.** For a set $A$ to be a subset of a set $B$ means that **\_\_**.

```text
all elements in A, also exists in B
```

**7.** Given sets $A$ and $B$, the Cartesian product $A \times B$ is **\_\_**.

$$
\{(a,b) \mid a \in A \text{ and } b \in B\}
$$

---

# Exercise Set 1.2

## 1. Which of the following sets are equal?

$$
A = \{a,b,c,d\}
$$

```text
A = C
B = D
```

$$
B = \{d,e,a,c\}
$$

$$
C = \{d,b,a,c\}
$$

$$
D = \{a,a,d,e,c,e\}
$$

## 2. Write in words how to read each of the following out loud.

**a.**

$\{x \in \mathbb{R}^{+} \mid 0 < x < 1\}$

**b.**

$\{x \in \mathbb{R} \mid x \leq 0 \text{ or } x \geq 1\}$

**c.**

$\{n \in \mathbb{Z} \mid n \text{ is a factor of } 6\}$

**d.**

$\{n \in \mathbb{Z}^{+} \mid n \text{ is a factor of } 6\}$

```text
a. for all elements of positive real numbers x, such that, x is between 0 and 1, not including 0 or 1

b. for all elements of real numbers x, such that, x is less than equal 0 OR x is greater equal to 1

c. for all elements of integers n, such that, n is a factor of 6
eg: 12 = 2*6

d. for all elements of positive integers n, such that, n is a factor of 6
```

## 3.

**a.** Is $4 = \{4\}$?

```text
false
cause: number != set
```

**b.** How many elements are in the set $\{3,4,3,5\}$?

```text
4
```

**c.** How many elements are in the set $\{1,\{1\},\{1,\{1\}\}\}$?

```text
3
```

## 4.

**a.** Is $2 \in \{2\}$?

```text
true
```

**b.** How many elements are in the set $\{2,2,2,2\}$?

```text
4
```

**c.** How many elements are in the set $\{0,\{0\}\}$?

```text
2
```

**d.** Is $\{0\} \in \{\{0\},\{1\}\}$?

```text
true
```

**e.** Is $0 \in \{\{0\},\{1\}\}$?

```text
false
```

## 5. Which of the following sets are equal?

$$
A = \{0,1,2\}
$$

$$
B = \{x \in \mathbb{R} \mid -1 \leq x < 3\}
$$

$$
C = \{x \in \mathbb{R} \mid -1 < x < 3\}
$$

$$
D = \{x \in \mathbb{Z} \mid -1 < x < 3\}
$$

$$
E = \{x \in \mathbb{Z}^{+} \mid -1 < x < 3\}
$$

```text
C = D
```

## 6.

For each integer $n$, let

$$
T_n = \{n,n^2\}.
$$

How many elements are in each of $T_2$, $T_{-3}$, $T_1$, and $T_0$? Justify your answers.

```text
# if this making an set of order pairs
# this is a template (family of sets), we run for each loop
// 0, 1, 2, 3,...

t_0 = {0}
$T_1$ = {1, 1}

for t_1
{(1,1)}

for t_2
{(1,1), (2, 4)}

at t_2, we have 3 elements/sets in our set
```

## 7. Use the set-roster notation to indicate the elements in each of the following sets.

**a.**

$$
S = \{n \in \mathbb{Z} \mid n = (-1)^k,\text{ for some integer }k\}
$$

```text

n = -1^ to power of any int: ...-1,0, +1...

# but, cause, exponent, either multiplies -1, eg: -1*-1*-1 or divides eg: -1 / -1 / -1 ,
so, if k is even => we get +1
if k is odd => we get -1

// so, n = -1^k => n , can only be 1 or -1
s = {1, -1}
```

**b.**

$$
T = \{m \in \mathbb{Z} \mid m = 1 + (-1)^i,\text{ for some integer }i\}
$$

```txt
// m is element of all integers,
// such that, m = 1 + (-1)^i,
// and i is just some int

1 + (-1)^3 = 1 + (-1) = 0
1 + (-1)^2 = 1 + 1 = 2

#so, again, -1 to power of even and odd, can only gives us, 0 or 2
T = {0, 2}

```

**c.**

$$
U = \{r \in \mathbb{Z} \mid 2 \leq r \leq -2\}
$$

```txt

// r is element of integers,
// such that, r is greater/equal 2 and smaller/eq of -2

false,
this is not possible,
for a value to be grater than +2 and smaller that -2

# this set is empty
U = { r ∈ ℤ | 2 ≤ r ≤ −2 } = ∅

```

**d.**

$$
V = \{s \in \mathbb{Z} \mid s > 2 \text{ or } s < 3\}
$$

```txt
// s is element of integers
// such that, s > 2 or s < 3

# this is an overlap, and covers all, real numbers

# though, we can not use (roster notation), {1, 2, 3, ...} is for finite or very clear patterns like, infinite positives and so on!!

Use set-builder notation (the form you already have):

{ s ∈ ℝ | s > 2 or s < 3 }

Or, simplified, since the condition covers all reals:

ℝ

```

**e.**

$$
W = \{t \in \mathbb{Z} \mid 1 < t < -3\}
$$

```txt
// t element of integers
// such that,
// t greater that 1
// and
// t less that -3

-3       1

(-inf to -3) or (1, +inf)

```

**f.**

$$
X = \{u \in \mathbb{Z} \mid u \leq 4 \text{ or } u \geq 1\}
$$

```txt
- u element of integers
- such that, u less than equal 4
- or
- u greater equal 1

(-inf, 4] or [1, +inf)
```

## 8.

Let

$$
A = \{c,d,f,g\}, \quad
B = \{f,j\}, \quad
C = \{d,g\}.
$$

Answer each of the following questions. Give reasons for your answers.

**a.** Is $B \subseteq A$?

```txt
false
```

**b.** Is $C \subseteq A$?

```txt
true
```

**c.** Is $C \subseteq C$?

```txt
true
```

**d.** Is $C$ a proper subset of $A$?

```txt
true
```

## 9.

**a.** Is $3 \in \{1,2,3\}$?

```txt
true
```

**b.** Is $1 \subseteq \{1\}$?

```txt
false
```

**c.** Is $\{2\} \in \{1,2\}$?

```txt
false
```

**d.** Is $\{3\} \in \{1,\{2\},\{3\}\}$?

```txt
true
```

**e.** Is $1 \in \{1\}$?

```txt
true
```

**f.** Is $\{2\} \subseteq \{1,\{2\},\{3\}\}$?

```txt
false
```

**g.** Is $\{1\} \subseteq \{1,2\}$?

```txt
true
```

**h.** Is $1 \in \{\{1\},2\}$?

```txt
false
```

**i.** Is $\{1\} \subseteq \{1,\{2\}\}$?

```txt
true
```

**j.** Is $\{1\} \subseteq \{1\}$?

```txt
true
```

## 10.

**a.** Is

$$
((-2)^2,-2^2) = (-2^2,(-2)^2)?
$$

```txt
(4, -4) = (-4, 4) => false, order matters for ordered pairs
```

**b.** Is

$$
(5,-5) = (-5,5)?
$$

```txt
false
```

**c.** Is

$$
\left(\sqrt[3]{8-9},\sqrt[3]{-1}\right) = (-1,-1)?
$$

```txt
(-1, -1) = (-1, -1)

true
```

**d.** Is

$$
\left(\frac{-2}{-4},(-2)^3\right)
=
\left(\frac{3}{6},-8\right)?
$$

```txt
(1/2, -8) = (1/2, -8)
true
```

## 11.

Let $A = \{w,x,y,z\}$ and $B = \{a,b\}$.

Use the set-roster notation to write each of the following sets, and indicate the number of elements that are in each set:

**a.** $A \times B$

```txt
4*2= 8

{(w,a), (w,b), (x,a), (x,b), (y,a), (y,b), (z,a), (z,b)}

```

**b.** $B \times A$

```txt
2*4=8
```

**c.** $A \times A$

```txt
{w,x,y,z} * {w, x, y, z}

4*4=16
```

**d.** $B \times B$

```txt
{a, b} * {a, b}

2*2=4
```

## 12.

Let $S = \{2,4,6\}$ and $T = \{1,3,5\}$.

Use the set-roster notation to write each of the following sets, and indicate the number of elements that are in each set:

**a.** $S \times T$

```txt
3*3=9

{(2,1), (2,3), (2,5), (4,1), (4,3), (4,5), (6,1), (6,3), (6,5) }
```

**b.** $T \times S$

**c.** $S \times S$

**d.** $T \times T$
