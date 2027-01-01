<!--

# mathematical proof:

// what is a math proof?

# is a reasoned argument, that establishes that a mathematical statement is true.

Why do we need proofs?
A proof forces us to examine every step of our reasoning.

For example, suppose someone claims:

If 5x + 3 = 33, then x = 6.

We can demonstrate this:
- Start with 5x + 3 = 33.
- Subtract 3 from both sides: 5x = 30.
- Divide both sides by 5: x = 6.
Each step has a mathematical justification.

This is the basic idea behind mathematical proofs: every conclusion must follow from something already established or assumed.

One important principle: When you're learning to write proofs, explain your reasoning rather than skipping steps that seem obvious to you.

======================

# even and odd

// first lets establish some (definitions)

# an integer n is even, if: there exists an integer k, such that:

n = 2k

# an integer n is odd, if there exists an integer k, such that:

n = 2k + 1

# so, these are facts!!

===

An even integer is simply an integer that can be expressed as twice another integer.

For example:
- 8 = 2 × 4
- 0 = 2 × 0
- −10 = 2 × (−5)
An odd integer is an integer that can be expressed as twice another integer plus one.

For example:
- 7 = 2 × 3 + 1
- −5 = 2 × (−3) + 1
- 1 = 2 × 0 + 1
Notice something important: the integer k can be positive, negative, or zero.

======================

How we use these definitions in proofs
The definitions work in both directions.

If you know that n is even, you can conclude:

n = 2k for some integer k.

And if you know that:

n = 2k, where k is an integer,

you can conclude that n is even.

This is because the expression matches the definition of an even integer.

The same applies to odd integers.

======================

a. Is 0 even?

Yes.

0 = 2 × 0

Since 0 is an integer, the definition is satisfied.

======================

b. Is −301 odd?

We need to express it in the form 2k + 1.

−301 = 2(−151) + 1

Since −151 is an integer, −301 is odd.

======================

# more definitions

# prime and composite numbers

==
// a positive integer n, is prime if:

   - n is greater than 1
   - its only positive divisors are 1 and n

// a positive integer n, is composite if:

   - n is greater than 1
   - it can be written as a product of, two positive integers, both greater than 1 and smaller than n

   so, something like: 12 = 3 * 4

      if has factors, greater than 1 and smaller than itself, cause, 12 biggest factor is 1 * 12 = 12 , (itself)

======================

For example:

Prime:

7 has only two positive divisors: 1 and 7.

Composite:

12 = 3 × 4

Both 3 and 4 are greater than 1 and smaller than 12.

Therefore, 12 is composite.

======================

Example 4.1.2 — Prime and composite numbers
a. Is 1 prime?

No.

The definition requires a prime number to be greater than 1.

b. Is every integer greater than 1 either prime or composite?

Yes.

For an integer greater than 1, there are two possibilities:
- It cannot be factored into two smaller positive integers. It is prime.
- It can be factored into two smaller positive integers. It is composite.

======================

c. First six prime numbers:

2, 3, 5, 7, 11, 13

d. First six composite numbers:

4, 6, 8, 9, 10, 12

One thing worth remembering: 1 is neither prime nor composite.

======================

======================

4. Proving existential statements
We've already studied existential statements in Chapter 3.

Recall that:

∃x ∈ D such that Q(x)

means that at least one element in the domain D satisfies Q.

Now we're going to learn how to prove that such an element actually exists.

Write this down:

A constructive proof of existence demonstrates that an object exists by:
1. Providing an actual example.
2. Providing a method or set of instructions for finding the object.
Let's examine the textbook examples.
Example 4.1.3 — Constructive proofs of existence
Example A

Prove that there exists an even integer that can be written in two ways as a sum of two prime numbers.

We need to find one such integer.

Try 10:

10 = 5 + 5

And:

10 = 3 + 7

All three numbers, 3, 5, and 7, are prime.

Also, 10 is even.

Therefore, we've demonstrated that such an integer exists.

Notice that we didn't need to prove something about every even integer. We only needed to find one example.

======================

# disproving (universal) statements using counterexamples:

// a universal conditional statement:

$\forall x \in D, P(x) \to Q(x)$

negate of this:

∃x ∈ D such that P(x) ∧ ∼Q(x)

#so, P(x) and ~Q(x) , means:

   condition/hypothesis = true and conclusion=false => the only case that (conditional) is false

#so, we change universal to existential
# and, we negate the predicate, which is a conditional here.

#this one object/case, that condition=true, and conclusion=false, is (counterexample)

## and it fails, the universal conditional

## basically, if does not work for one element in our set, we proved, it does not work! false
## although, it might work for other elements!!

======================

# disprove, this statement, by a counterexample

For all real numbers a and b, if a² = b², then a = b.

so,
P(x) = $a^2 = b^2$

Q(x) = $a = b$

for every a and b in {real_numbers}, if, a squared = b square, (true) then, a = b (true)

#so the claim is, two numbers are equal , their squares are also equal

#to disprove this:

   find two real numbers for which:
      - their squares are equal
      - the numbers themselves are not equal

let's try

a = 1

b = -1

1^2 = (-1)^2
1 = 1

so, condition/hypothesis $a^2 = b^2$ is true

but, conclusion: $a = b$ is false => 1 != -1

#so, we found , (one) counterexample => so, universal statement is (false)

======================

A few examples can help you discover patterns, but they cannot prove a universal statement.

On the other hand, one counterexample is enough to disprove a universal statement.

======================

#proving universal statements:

# a universal conditional statement

$∀x ∈ D, P(x) → Q(x)$

//two methods
   - method of exhaustion
   - generalizing from the generic particular

===
method 1: Exhaustion

#so, if our set is finite, we can check every single term, against, our conditional, predicates, etc..

===
example:

Every even integer from 4 through 26 can be written as a sum of two prime numbers.

We simply check every even integer in that range:

Even integer	Sum of two primes
4	            2 + 2
6	            3 + 3
8	            3 + 5
10	            5 + 5
12	            5 + 7
14	            11 + 3
16	            5 + 11
18	            7 + 11
20	            7 + 13
22	            5 + 17
24	            5 + 19
26	            7 + 19

We've checked every possible even integer in the specified range.

Therefore, the statement is proved.

======================

When does exhaustion become a problem?

Suppose we want to prove:
Every even integer greater than 2 can be written as a sum of two prime numbers.

Can we use exhaustion?

No.

There are infinitely many even integers greater than 2. We cannot check every single one.

Even when a domain is technically finite, checking every possibility might be impractical if the number of cases is enormous.

So we need a more powerful method.

======================

#the other method:

generalizing from the generic particular:

// to prove, that, every element satisfies the required property:

   - choose a particular but arbitrary, element of the set
   - show that this element, satisfies the required property
   - because, the element was arbitrary => the result applies to every element in the set

# example:

let x be = an arbitrary integer

so, x , is basically a random int, we pick from the set of {integers}

#now, if we prove something about (x), the result applies to every integer.

this is the idea of (generalizing from the generic particular)

======================

#example, a math trick

Imagine asking someone to:

1. Pick any number.
2. Add 5.
3. Multiply the result by 4.
4. Subtract 6.
5. Divide by 2.
6. Subtract twice the original number.

The final result will always be 7.

===
so,
let x to represent this random term, from the set of {integers}

steps:

pick a number = x

add 5:
x + 5

multiply by 4:
4(x + 5) = 4x + 20

subtract 6:
4x + 20 - 6 = 4x + 14

divide by 2:
(4x + 14) / 2 = 2x + 7

subtract twice of the original number:

# +2x and -2x = cancels out
2x + 7 - 2x = 7

so, result = 7

now, we can do this for any integer x => algebra will work!

======================

# method of direct proof

#a universal conditional statement:

$∀x∈D, P(x)→Q(x)$

# we are trying to prove it!!

read as: "for every x in the domain D, if P(x) is true, then Q(x) is true"

for example:

"every even integer has an even square"

domain D = all integers

predicates:
P(n) = n is even
Q(n) = n^2 is even

===
so,
we get something like this:

for every integer n, if $n$ is even, then $n^2$ is even.

===
The problem: there are infinitely many integers. You can't check them one by one. You need a general argument that works for any integer at once.

===
so, now to prove this (universal conditional), we use (generic particular) method,

and, we pick an arbitrary (even integer) and prove it against our statement,
then, apply the result => to all particular elements x of our set

======================

#now, lets do the (direct proof)

step1: rewrite in universal conditional form

get the statement into formal shape:

P = is even
Q = it's square is even

$\forall x \in D, P(x) \to Q(x)$

∀n ∈ Z," if "n" is even, then "n^2 " is even"

also,
D = $\mathbb{Z}$
P(n) = n is even
Q(n) = n^2 is even

===

step2:

let x be = an arbitrary even int

and, P(x) = true (cause: x is assumed even)

# and again, x is just a placeholder for any (even integer)

===

step3: use definitions/algebra to show Q(x) is true

fact:
n int is even, if can be written equal to 2k, k is just some other int

so,
n = 2k

now, what is $n^2$

# here, n = 2k , so we plug into, n^2
# also, use rule of exponent, distribute outside () exponent
$n^2 = (2k)^2$  => $(2k)^2 = 4 k^2$

# our $n^2 = 4k^2$

==
#from this part on, we need to show, n^2 is even:
// show it has this form:
n^2 = 2×(some integer)

# also, we should write this like definition of even number, which is , n = 2k
# so, we said, n^2 is also even, so, we write: n^2 = 2k

#we factor out a 2
$4k^2$ becomes:

2 * (2k^2)

# so, we end up with something like this

$n^2 = 2(2k^2)$

#this has the form: n = 2k

we just have to be sure, $2k^2$ is an integer?

==this is why 2k^2 is an integer:

Why the leftover 2k^2  is an integer

The definition of even says the number must be 2× an integer. So we must check: is 2k^2  an integer?

• k is an integer (that was given: n=2k for some integer k).

• $k^2=k⋅k$ is an integer (integer × integer = integer).

• $2k^2=2⋅k^2$  is an integer (integer × integer = integer).

So yes, $2k^2$  is an integer.

===

The renaming step
To make it match the definition cleanly, we give that integer a name:

$m=2k^2$
Then:

$n^2=2m$
where m is an integer. That is exactly the definition of "even." So n^2  is even. ✓


======================

Why this proves the universal statement

Look back at what you used about n:
• You only used "n is even" (i.e., n = 2k).
• You never used a specific value like n = 4 or n = 100.
So the argument works for any even integer. Since n was arbitrary, the conclusion holds for all even integers:

$∀n∈Z,n\ even→n^2\ even$ ✓

======================
======================
======================
======================
======================

-->
