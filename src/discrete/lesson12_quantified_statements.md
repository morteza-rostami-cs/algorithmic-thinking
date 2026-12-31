<!--

# more on quantified statements

#===========================

# negating quantified statements

===
# negate universal statements

"all mathematicians wear glasses"

let M be = all mathematicians

#for every x, element of M, such that: x wears glasses

$\forall x \in M |$ WearGlass(x)

# to negate this (universal) statement, we need to make it false.

# to make it false, we only need one (counterexample),

"there is at least (one) mathematician, who does not wear glasses"

#===========================

#general rule:

// the negation of a (universal) statement, is an (existential) statement

===
#universal negation rule::

#negate of a universal statement:
${\sim}(\forall x \in D,\ Q(x))$

#is logically equivalent to:
$\exists x \in D\ |\ {\sim}Q(x)$

#read as:
there exists an x, element of D, such that: not Q(x)

//basically, Q(x) is not true for at least one object x of D

#===========================

# in other word:

Original:

$∀x ∈ D, Q(x)$

"Every element in D satisfies Q."

Negation:

$∃x ∈ D\ such\ that\ ∼Q(x)$

"There is at least one element in D that does not satisfy Q."

===
# about: ~Q(x)

   - find a x value that Q(x) ,fails, evaluate to (false)
   - so, ~(false) = true (we flip it),
   - so, the existential is satisfied (cause: it needs true)

## bottom line, we use (existential) to (negate) universal, cause: (universal) fails, even if,
## Q(x) = false , even for one x

So, to negate a universal statement, we simply need to claim that at least one element fails.

#===========================

# example, of negating:: universal statement

$\forall x \in \{primes\} | p\ is\ odd$

// our universal statement says
#every prime number is odd

# lets negate it:

   - change $\forall$ to $\exists$
   - negate the predicate

result:
$\exists a$ prime p, such that: (p is not odd)

#english
"there exists a prime number that is not odd"

2 is the example of it

#===========================

# negating existential statements:

// existential, is true => even if, it is true, for only one case of x

// to prove it is true, or make it false => we have to prove, it is false for all x's in our set

// we can not just say, it is false for 5 out of 10 things, cause, it only need one, to be true

## so, to negate, (existential) we use (universal)

#===========================

∃a triangle T such that the sum of the angles of T equals 200°.

Read this as:

"There exists a triangle whose angles add up to 200°."

To negate it:
1. Change ∃ to ∀.
2. Negate the predicate.
The result:

∀triangles T, the sum of the angles of T does not equal 200°.

Notice how the quantifier changed from existential to universal.

===
#other example (existential)

"some politicians are honest"

# how to negate this? or make it false?

we need to prove that alls cases of x, are false.

so, there is not honest politicians at all.

"all politicians are dishonest"
or
"no politicians are honest"

#===========================

#the negation of existential is universal

Existential negation rule
∼(∃x ∈ D such that Q(x))

is logically equivalent to:

∀x ∈ D, ∼Q(x)

Some are → All are not

#so, Q is false (flip it to true) for all x's in D

#===========================


#===========================

# negating universal conditional statements

// with conditional:

condition->conclusion -- true and false -- promise is false (the only case, that promise is false)

#now, universal conditional statement, has this form:
$\forall x \in X, | P(x) \to Q(x)$

#for every x, in set X, such that, if P(x)=true, then Q(x)=true

#so, the only case that universal fails,
is, if we find an x, that is, P(x)=true, and , Q(x)=false

#negate the universal like this:

   - change universal to existential
   - negate the conditional

# to negate the conditional, we need P(x)=true and ~Q(x) !(false)=true (so, flipped)

${\sim}(P(x) \to Q(x)) \equiv P(x) \land {\sim}Q(x)$

A conditional is false only when:
- Its hypothesis is true.
- Its conclusion is false.

#===========================

Negation of a universal conditional
∼(∀x, P(x) → Q(x))

is logically equivalent to:

∃x such that P(x) ∧ ∼Q(x)

In ordinary English:

There is at least one x for which P is true and Q is false.

#===========================

#also, we can look at conditional this way:

if, something is a square, then: it is a rectangle

$\forall x \in {shapes}\ | square(x) \to rectangle(x)$

# every square -> has property, rectangle

# every P has property Q

===
To disprove a claim of the form "Every P has property Q," we need to find an object that:
1. Satisfies P.
2. Does not satisfy Q.
That object is a counterexample.

#===========================
#===========================

Now consider:

"If a computer program has more than 100,000 lines, then it contains a bug."

Let's identify the predicates:
- P(x): The program has more than 100,000 lines.
- Q(x): The program contains a bug.
The original statement is understood universally:

∀x, P(x) → Q(x)

Its negation is:

∃x such that P(x) ∧ ∼Q(x)

In English:

"There is at least one computer program that has more than 100,000 lines and does not contain a bug."

That's the correct negation.

The important thing is that the program must satisfy the original condition (more than 100,000 lines) but fail the conclusion (contains a bug).

#===========================
#===========================
#===========================
#===========================
#===========================
#===========================
#===========================
#===========================

-->
