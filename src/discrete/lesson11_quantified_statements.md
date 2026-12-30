<!--

# logic: quantified statements

# statement is a sentence, that is either true or false

   5 is greater than 3

# a (predicate), is a sentence containing one or more variables, that when we plug in values, then it becomes a statement.

   x is greater than 3

================

#what is the (domain) of a predicate?

   is the set of values that we are allowed to plugin for that variable. (a range of input values)

eg:

$P(x): x^2 > x$

#the domain here can be, all real numbers, or all positive integers and so on...

================

# predicate notation

// we give it a (P), represent a predicate

P(x) = x^2 > x

#the we can plugin, 2
P(2) = 2^2 > 2 = 4 > 2 => true

================

The key idea: P(x) is a predicate, but P(2) is a statement because we've replaced the variable with a specific value.

================

# truth set

the truth set, of a predicate => are all the input values (domain) that make our predicate (true)

#notation
$\{x \in D\ |\ P(x)\}$

#read: the set of all x in D, such that P(x) is true

================

example:

factor is a number that divides another number (evenly), no remainder

   8 / 2 = 4 => 2*4=8
   so, 2 and 4 => are factors of 8

Q(n) = n is a factor of 8

==
case A:
let's say: domain = positive integers

so, the positive integers who divide 8 evenly:

# factors
1, 2, 4, 8

# our truth set, (domain)
{1, 2, 4, 8}

===
case B: domain = all integers

now, we also allow (negative factors) of 8

-1*-8=8
-2*-4=8

truth set:
{-8, -4, -2, -1, 1, 2, 4, 8}

#so, predicate , is our rule
# then we have a domain, a range of possible inputs
# based on these two things => our (truth set) changes

================

# universal quantifier: $∀$

$∀$ means: for all, for every, or for each

basically, it let us, to make a statement, about (every) element in a set of domain

eg:

$\forall\ x \in H,$ x is mortal

#where H, is a set of all human beings

#read as:
for every x in the set of human beings, x is moral

#we are declaring, all human beings are mortal

================

# understanding universal statements

#so, our predicate is this
$P(x): x^2 \geq x $

#and this is our domain
D = {1, 2, 3, 4, 5}

now,
$\forall x \in D,\ x^2 \geq x $

#so, the condition, must be true for every single element in set D

so, p(1), p(2)... and so on

p(1) = 1^1 >= x = 1 >= x =>true

#if every case true, therefore: universal statement is true

x	x²	   Is x² ≥ x?
1	1	   True
2	4	   True
3	9	   True
4	16	   True
5	25	   True

# this is called (method of exhaustion), so check every element in our domain, against our rule

================

# how to prove, a (universal statement) is false

// use a counterexample
// find a value from the domain, that makes the predicate, false

consider: this universal statement
$\forall x \in R, x^2 \geq x$

#read as: the inequality is true for every real number R

let x be = 1/2

$(½)² ≥ ½$

$¼ ≥ ½$

so, false
therefore, entire, universal statement is false

================

Universal statement: $∀x ∈ D, P(x)$
$True$
P(x) is true for every element in D.

$False$
At least one element in D makes P(x) false.

================

#existential quantifier: $\exists$

$\exists$ means: there exists, there is at least one, or true for some

eg:
$\exists p \in P$ such that p is a student in math 140

let, P = set of all people

read as:
there exists at least one person p, who is a student in Math 140

#so, we only need one element from our (input domain) to satisfy the (predicate)

================

#understanding existential statements

∃m ∈ Z⁺ such that m² = m

#read as:
there is m, element of (positive int), such that, m^2 = m

- Z⁺ means the positive integers.
- m² = m is the predicate.

- We need to find at least one positive integer that satisfies it.

let m = 1

1^2 = 1 :: 1 = 1 :: true

therefore, existential statement is true

================

# how to prove, an existential statement is (false)?

an existential statement, is false, only if the (predicate) is false, for every element in its domain

∃m ∈ {5, 6, 7, 8} such that m² = m

#we need to check every element, against our rule: (prove all false)

m	m²	   m² = m?
5	25	   No
6	36	   No
7	49	   No
8	64	   No

================

#prove true or false, do these

Existential statement: ∃x ∈ D such that P(x)
True
At least one element in D makes P(x) true.

False
Every element in D makes P(x) false.

================

# translating formal (logic) statements into, ordinary English

$∀x ∈ R, x² ≥ 0$

#in english, we could write this several ways:

// all real numbers have nonnegative squares
// the square of every real number is nonnegative
// the square of each real number is greater than or equal to zero

===
#also this pattern comes up:
"No real numbers have property P" can express the same thing as "All real numbers do not have property P."

===

another eg:

$∃m ∈ Z⁺ such\ that\ m² = m$

Possible translations:
- There is a positive integer whose square equals itself.
- At least one positive integer is equal to its own square.
- Some positive integer has a square equal to itself.

================

# trailing quantifiers

# if these are quantifiers:

   "for any"
   "there exists"

// they can come in the beginning or end of a sentence:

For any integer n, 2n is even.

Can become:
2n is even for any integer n.

===
There exists a real number x such that x² ≤ 0.

Can become:
x² ≤ 0 for some real number x.

================

# translating ordinary English into formal logic notation:

example:

#all triangles, have tree sides

step1:
identify the quantity, something like: "all", "for every", "there exists" and so on...

"all" => universal quantifier

let T be = set of all triangles

$\forall t \in T, t\ has\ tree\ sides$

===
#another example:

# "no" dogs have wings

// here, we say no to all dogs, so, (universal)

let do be = all dogs

$\forall d \in D,$ d does not have wings

===
another example
c. Some programs are structured.

"Some" means there exists at least one.

let P be = the set of all programs

$\exists p \in P,$ such that, p is structured

================

One thing to watch: the word "some" in mathematics means at least one, not necessarily more than one.

================
================
================
================

-->
