<!--

# sets and elements

# set of all integers from 1 to 100

I = {1, 2, 3, ..., 100}

# 57 is an elements of set I
57 ∈ I

# is not element of
$$
x \notin A
$$
# set-roster notation:

# list elements of a set, inside braces {}, this is called (set-roster-notation)

{1, 2, 3}

# for a long list ... , is read as, "and so forth"

{1, 2, 3, ..., 100} # 1 to 100

# set of: all positive integers (infinite)
{1, 2, 3, ...}

# as long as sets have the same elements, it's the (same set)

{1, 2, 3} == {3, 1, 2}

# also, duplicates, also does not matter
{1, 2, 3} == {1, 1, 2, 3, 3, 3}

# listing an element more than once => does not add new element.

# this is called (axiom of extension)
   - order does not matter
   - repetitions does not matter
   #still the same list

#===============

# different things
{0} !== 0

// a set with element zero and number zero

#===============

# a set also can have another set in it

{1, {1}} // length = 2 elements

#===============

# a family of sets

// a set whose members are (sets)

// eg: {{0}, {1,-1}, ...}

// so, we get something like this:

// for each nonnegative integer, meaning: 0,1,2,3,....+inf

// do this: {n, -n}

// this is just the template, {n, -n} we apply to each n value, as we loop, 0, 1, 2, 3, ...

so, we get
{0, -0} which is just {0} and we keep going

// our set family looks like this
{{0}, {1, -1}, {2, -2}, ...}

#a more formal notation:

for each nonnegative integer n, let: U_n = {n, -n}

then:
U_1 = {1, -1}
U_2 = {2, -2}
and so on...

# also, special case for {0, -0}
# Because 0 and −0 are the same number, U_0  has only one element.

#===============

# common sets of numbers:

Symbol	   Meaning
R	         The set of all real numbers
Z	         The set of all integers
Q	         The set of all rational numbers, or quotients of integers

Try identifying some elements

# -2 is element of integers
$−2∈Z,$

# 1/2 is element of rational numbers
$1/2∈Q,$

# sqrt(2) is element of real numbers
$√2∈R.$

#===============

# what are supper scripts?

// + - or "nonneg" =>they describe parts of a set

// restricts a set to it's, positive, negative, or nonnegative elements


is the set of positive real numbers, while

# set of positive real numbers
$\mathbb{R}^+$

# set of nonnegative, 0, 1, 2, 3,... integers
$\mathbb{Z}_{\text{nonneg}} = \{0, 1, 2, 3, 4, \dots\}$

#===============

<───────┬───────┬───────┬───────┬───────┬───────┬───────▶
       -3      -2      -1       0       1       2       3


# so, zero is neither positive or negative
# to it's right => positive real numbers
# to it's left => negative real numbers

# real number is vs imaginary or complex numbers

# between integers, eg: 0 to 1 , we have other real numbers, like: 2.3, .5, sqrt(2) and so on

# real numbers are (continuous)
   - there is not holes (undefined)
   - also, between 1 to 2, we have infinite smaller values, eg: 2.5

# but, discrete, means, we jump from 1 to 2 to 3 and so on, so, we have a set of values, {0, 1, 2, 3, ...} nothing in between

#===============

# set builder notation:

# lets make a set of integers between, -2 and 5

// we are selecting from this set, (integers)
x ∈ Z

// condition

-2 < x < 5

# builder notation
# | =>means: such that
{x ∈ Z | -2 < x < 5}

# read:
"the set of all integers x, such that x is strictly between, -2 and 5"

# resulting set
{−1,0,1,2,3,4}

# -2 and 5 => are not included

===
# general form of builder notation

let S be a set of elements
let P(x) be a property or rule,
that an element of S may or may not satisfy

{x ∈ S | P(x)}

means:
"the set of all x in S such that, P(x) is true"

# another example, picking from positive integers
$$
\{x \in \mathbb{Z}^{+} \mid -2 < x < 5\}
$$
#===============

# subset

A = {1,2}   B={1,2,3}

#check if, each element of A, exists in B ? (if so, A is a subset of B)

$1 \in B$
$2 \in B$

#every element of A is also an element of B,
# so A is a subset of B
$A \subseteq B$

#so, A is contained in B
# or, B contains a

#or, we can say: for every element x, $x \in A$, then $x \in B$
#basically, every element x, is in A and is in B

# not a subset
A = {1,2} and B = {1,2,3}

# 3 is not in A
# so, B is not a subset of A

$B\nsubseteq A.$

# not a subset, is enough to find, even one element of first set that is not in second!!

===
# what is a proper subset?

a set A is a proper subset of B when:
   - every element of A is in B
   and
   - at least one element of B is not in A

   eg: a={1,2} and B={1,2,3}

#===============

# subset example

Let

$$A=\mathbb{Z}^{+},$$

# all integers, 0 to 100 , (including start,end)
$$B=\{n\in\mathbb{Z}\mid 0\le n\le100\},$$

and

$$C=\{100,200,300,400,500\}$$

Before evaluating the statements, note:

- $(A)$ contains all positive integers.
- $(B)$ contains the integers from $(0)$ through $(100)$, including both endpoints.
- $(C)$ contains the five listed numbers.

# check this: $B \subseteq A$
   false
   - cause: 0 is not an element of A, $0 \notin A$
   therefore:
   $B\nsubseteq A$

# check this: C is a proper subset of A

   true
   cause: every element of C is a positive integer, so every element of C is in A

   also: C is a proper subset of A
   cause: $1 \in A$, but $1 \notin A$
   and as long as A has at least one element that is not in C, C is a (proper subset)

# check this: C and B have at least one element in common
   true
   cause: 100 is in both sets

# d. is C a subset of B $(C\subseteq B)$
   false
   cause: for eg: $200 \in C$ , but $200 \notin B$

# $(C\subseteq C)$

   true
   cause: every element of C is in C

   # every set , is a subset of itself

#===============

# some examples

# this is false: set {2} is not an element
### b. $\{2\}\in\{1,2,3\}$

### d. $\{2\}\subseteq\{1,2\}$
   true
   {2} is a subset

### e. $\{2\}\subseteq\{\{1\},\{2\}\}$
   false
   {2} has element 2
   which is not in {{1}, {2}}

### f. $\{2\}\in\{\{1\},\{2\}\}$

   true
   set {2} is an element

#===============

# ordered pair

# same thing
# order does not matter in set elements!
{1,2} = {2,1}

#now, ordered pairs, we show with ()

# order matters an pairs are not equal
(1,2) and (2,1)

===
# equality of ordered pairs

(a,b) = (c,d)

their equal only if: a = c and b = d

# both corresponding positions must match

#===============

# how to represent an ordered pair, using sets?

{{a}, {a,b}} = (a,b)
when a != b

#===============

Are these equal:

$$
\left(3,\frac{5}{10}\right)
\quad\text{and}\quad
\left(\sqrt9,\frac12\right)?
$$

Check the corresponding positions:

$$
3=\sqrt9
\qquad\text{and}\qquad
\frac{5}{10}=\frac12.
$$

Both match, so the ordered pairs are equal.

#===============

# cartesian product:

let
A = {1,2,3}
B = {u,v}

$A \times B$

// make order pairs, where:
   - the first element comes from A
   - the second element comes from B

// second set first, u and then v
$A \times B$ = {(1,u), (2,u), (3,u), (1,v), (2,v), (3,v)}

// first set first, 1, 2, 3
{(1,u), (1,v), (2,u), (2,v), (3,u), (3,v)}

# both are correct, in set, order of element does not make it a different set!

===
# cartesian product notation:

For sets $(A)$ and $(B)$,

$$
A\times B=\{(a,b)\mid a\in A\text{ and }b\in B\}
$$
# read:
order pairs (a,b) such that, a is element of A and b is element of B

#===============

understand that, in order pairs, order does matter:

$A \times B$
is different from
$B \times A$

# also, multiply two sets with similar elements, gives us duplicates like: (v,u), and (u,v)
# although, these are different ordered pairs

B = {u,v}

$B \times B$ = {(u,u), (u,v), (v,u), (v,v),}

===
# and as you see, here we have multiplication/counting principle:

{v,u} * {v,u} = 2*2=4 options - either 2^2 or 2*3 etc...

#===============

# cartesian product, gives you a set of ordered pairs!!

# this set of ordered pairs in particular:
// contains all ordered pairs (x,y) where both x and y, are real numbers
$$
\mathbb{R}\times\mathbb{R}
$$
# this is basically,
// every ordered pair in $\mathbb{R}\times\mathbb{R}$ is a (point) on 2d cartesian plane

#===============



-->
