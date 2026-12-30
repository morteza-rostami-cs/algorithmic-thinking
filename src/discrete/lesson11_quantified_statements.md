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

# universal conditional statements:

#general form
$∀x ∈ D, P(x) → Q(x)$

#read as:
for every x in domain D, if P(x) id true, then Q(x) is true

#so, the rule, a (conditional), will be applied to all elements of D,
# and if applies to all elements of D, then: universal conditional statement is true

================

eg:
"If a real number is greater than 2, then its square is greater than 4."

parts:
domain = real numbers, R

find, p(x) and p(q)

p(x): x > 2
q(x): x^2 > 4

then, p(x)->p(q)

#formal notation
$∀x ∈ R, (x > 2) → (x² > 4)$

so, ofr every real number x, if, x > 2, then: x^2 > 4

and, q must be true , for p to be true

#its truth table

x	x > 2	   x² > 4	Conditional
3	True	   True	   True
5	True	   True	   True
2	False	   False	   True
1	False	   False	   True
-3	False	   True	   True

# there is not, true, false => which would make the (conditional) promise = false!!

and as you see, for x=-3, we get, false, true and conditional is (vacuously true)
cause: hypothesis x > 2 is false.

A conditional P → Q is false only when P is true and Q is false.

================

Therefore, to disprove a universal conditional statement, we need to find an x for which:
1. P(x) is true.
2. Q(x) is false.
That x is a counterexample.

================

================

Example 3.1.9 — Translating statements
Let's translate some ordinary English statements into formal notation.

Statement A:

"If a real number is an integer, then it is rational."

Let:
- P(x): x is an integer.
- Q(x): x is rational.
Formal form:

∀x ∈ R, P(x) → Q(x)

Statement B:

"All bytes have 8 bits."

Let:
- P(x): x is a byte.
- Q(x): x has 8 bits.
Formal form:

∀x, P(x) → Q(x)

Statement C:

"No fire trucks are green."

Let:
- P(x): x is a fire truck.
- Q(x): x is green.
Formal form:

∀x, P(x) → ∼Q(x)

The important point is that "no fire trucks are green" means every object that is a fire truck is not green.

It does not mean that no green objects exist.

================

# equivalent forms of universal statements

These two forms are equivalent:

$∀x ∈ U, P(x) → Q(x)$

and

$∀x ∈ D, Q(x)$

## restrict the (domain) or use a (conditional) with a more general domain

The big idea
When you want to say "every so-and-so has property Q," there are two styles:

Broad domain + a condition: "Take every object in the universe. If it's a so-and-so, then it has Q."

Narrow domain: "Take only the so-and-sos. Each one has Q."

===
These say the same thing. The first makes you check all objects but adds an "if" to filter; the second filters up front by shrinking the domain. The lesson: you can either restrict the domain, or use a conditional — same logic.

===

example:

"all squares are rectangles"

form 1 -- broad domain, with a condition

$∀x∈U, Square(x)→Rectangle(x)$

#here, domain, U = is every object in the universe
# and, it has to be a square->rectangle , both at the same time! (we filter it with a conditional)

Read: "For every object x in the universe U, if x is a square, then x is a rectangle."

===
form 2 -- narrow domain, and use no condition

$∀x\ ∈\ D, Rectangle(x)$

# domain is = D = {squares}
#so, domain is a subset of U(all objects), that pass Square(x) already

# then, we use one statement Rectangle(x), that has to be true for all elements of {squares}

## so, these 2 forms are, really the same things!

================

================

# equivalent forms of existential statements

These two forms are equivalent:

∃x such that P(x) ∧ Q(x)

and

∃x ∈ D such that Q(x)

===
the same idea here:

#we either say: (general set + and)
$\exists x \in U\ | P(x) \land Q(x)$

#there is some element in U(all objects in world or just the bigger set) such that, passes both: p(x) and q(x)

or:

#we can use a more restricted set, that already passes, P(x) = true

$\exists x \in D\ |\ Q(x)$

#there is at least one element in D, that passes Q(x) = true

===
example:

Example 3.1.11 — An even prime number
Consider:

"There is an integer that is both prime and even."

Define:
- Prime(n): n is prime.
- Even(n): n is even.
The first formal version is:

∃n ∈ Z, Prime(n) ∧ Even(n)

This says there is an integer that satisfies both conditions.

We can also express it as:

∃ prime n, Even(n)

Read this as:

"There exists a prime number that is even."

Or:

∃ even n, Prime(n)

Read this as:

"There exists an even number that is prime."

All three statements mean the same thing.

And we know the statement is true because 2 is both prime and even.

Notice the difference between universal and existential statements:
- Universal: Every object satisfying P must satisfy Q.
- Existential: At least one object satisfying P must also satisfy Q.

================

================

# implicit quantification

sometimes mathematical statements don't explicitly include quantifiers.

sometimes, we have to understand the quantifier, (for every, there exists and so on..) from the context
so, it is not explicit in english

example:

"if a number is an integer, then it is rational"

# it does not say "for every number" explicit
# but we talking about, set of all rational numbers

let R be = set of all rational numbers

$\forall x \in R, Integer(x) \to Rational(x)$

===
#this example, says, there are two even integers, that if we add them we get 24 (existential)

"24 can be written as a sum of two even integers."

This statement doesn't explicitly say "there exists."

But it means:

∃a ∈ Z, ∃b ∈ Z, Even(a) ∧ Even(b) ∧ a + b = 24

It is existentially quantified.

For example, 24 = 10 + 14.

================

================

Why does implicit quantification matter?
Consider:

x > 2 → x² > 4

What exactly does this statement mean?

By itself, it contains a variable x but doesn't tell us whether the statement is about every x or some particular x.

In a mathematical context, we might understand it as:

∀x ∈ R, (x > 2) → (x² > 4)

The quantifier is understood rather than explicitly written.

This matters because the quantifier changes what we're claiming.

Compare:
- "Every real number has a positive square."
- "There is a real number with a positive square."
The first makes a claim about all real numbers. The second only requires one example.

================

$⇒ and ⇔$

$P(x) ⇒ Q(x)$

# for every x, if P(x)=true, then, Q(x)=true

// so, every object x in our set, just satisfy, P and Q

and, there is this one
$P(x) ⇔ Q(x)$

means:
for every x, P(x) and Q(x) must have the same truth value,

#meaning: both P and Q => produce the same, output set

================
================

Example 3.1.12 — Comparing truth sets
The textbook defines three predicates over the positive integers, Z⁺:
- Q(n): n is a factor of 8.
- R(n): n is a factor of 4.
- S(n): n is less than 5 and n is not 3.
Let's find their truth sets.

Predicate Q(n): factors of 8

The positive factors of 8 are:

Q = {1, 2, 4, 8}

Predicate R(n): factors of 4

The positive factors of 4 are:

R = {1, 2, 4}

Predicate S(n): less than 5 and not 3

The positive integers less than 5 are 1, 2, 3, 4.

Removing 3 gives:

S = {1, 2, 4}

Now compare the sets:
Q(n)

1, 2, 4, 8

Factors of 8

R(n) and S(n)

1, 2, 4

Both have exactly the same elements.

We can now make three conclusions.

First:

R ⇒ Q

Every element in R is also in Q.

Because every factor of 4 is also a factor of 8.

Second:

R ⇔ S

R and S have exactly the same elements.

Both truth sets are {1, 2, 4}.

Third:

S ⇒ Q

Every element in S is also in Q.

Again, {1, 2, 4} is contained in {1, 2, 4, 8}.

The key idea is:
- P ⇒ Q means the truth set of P is contained in the truth set of Q.
- P ⇔ Q means the truth sets are identical.
You can think of ⇒ as a subset relationship between truth sets, and ⇔ as equality between truth sets.

================

$R ⇔ S$

so, this simply means, when we put x, into our predicate, R or S =>then produce the same (output set)

# and this
$P ⇒ Q$

means, that (truth set) of P is a subset of (truth set) of Q
#and, by truth set :: we mean the objects that pass the rule of predicates, P and Q

================

================

5. More examples of implicit quantification
The textbook gives two more examples to show why context matters.
Example A — An algebraic identity
Consider:

(x + 1)² = x² + 2x + 1

The textbook treats this as a universally quantified statement.

It means:

"For every real number x, the left side equals the right side."

We could write:

∀x ∈ R, (x + 1)² = x² + 2x + 1

This is an identity: it holds for every real value of x.
Example B — Solving an equation
Now consider:

"Solve 3x − 4 = 5."

This is not asking us to prove that the equation is true for every x.

It's asking us to find an x that makes the equation true.

In other words, we're looking for an existential solution:

∃x ∈ R such that 3x − 4 = 5

Solving:

3x − 4 = 5

3x = 9

x = 3

We found one value that satisfies the equation.

Important distinction:
- An identity is true for every value in its domain.
- An equation-solving problem asks us to find values that make the equation true.
This is why identifying the quantifier is so important. It tells us what we're trying to establish.

================

$∀x, Blue(x) → Triangle(x)$

#this means: for every object x in our set, x is blue =true -> x is a triangle = true

so, every blue object, is also a triangle

================
================
================
================
================
================

-->
