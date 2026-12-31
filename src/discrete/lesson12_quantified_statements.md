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

one big idea:

∀ is a giant AND. ∃ is a giant OR.

===
Suppose the domain is finite: $D={x_1,x_2,…,x_n }$. There are only n objects.

∀ is a big AND

$∀x∈D,\ Q(x)$

means: Q holds for every object in D. So it's the same as saying:

$Q(x_1 )∧Q(x_2 )∧⋯∧Q(x_n )$

"Q(x₁) is true AND Q(x₂) is true AND … AND Q(xₙ) is true."

Universal = conjunction of all the cases. ✓

#===========================

∃ is a big OR

∃x∈D such that Q(x)

means: at least one object in D has Q. So it's the same as:

$Q(x_1 )∨Q(x_2 )∨⋯∨Q(x_n )$

"Q(x₁) is true OR Q(x₂) is true OR … OR Q(xₙ) is true."

Existential = disjunction of all the cases. ✓

#===========================

#some examples of this:

Example A — the ∀ one

Let Q(x) be "x * x = x" and D={0,1}.

Claim: $∀x ∈ D, Q(x)$

Unpack it — check every element:
• Q(0): 0*0=0 → T
• Q(1): 1*1=1 → T

As a big AND:

$Q(0) ∧ Q(1) =T∧T=T$

So the universal statement is true — both elements satisfy Q. ✓

===
Example B — the ∃ one

Let Q(x) be "x + x = x" and D={0,1}.

Claim: ∃x ∈ D "such that" Q(x)

Unpack it — is at least one element good?
• Q(0): 0+0=0 → T
• Q(1): 1+1=1 → F (2 ≠ 1)

As a big OR:

$Q(0) ∨ Q(1) =T∨F=T$

So the existential statement is true — x = 0 works. ✓

#===========================

# what was de morgan's law:

¬(p ∧ q)  ≡  ¬p ∨ ¬q

"The negation of 'p AND q' is 'not p OR not q'."

¬(p ∨ q)  ≡  ¬p ∧ ¬q

"The negation of 'p OR q' is 'not p AND not q'."

#this is how we can make, and , or => false

===

#===========================

Why negation behaves like De Morgan

This is the payoff. Since ∀ is a big AND and ∃ is a big OR, negating them must follow De Morgan's laws.

Negating ∀ → becomes ∃ with negated predicate

Start with $∀x, | Q(x) = Q(x_1 )∧Q(x_2 )∧⋯$

Negate it:

$∼(Q(x_1 )∧Q(x_2 )∧⋯)$

Apply De Morgan (negate AND → OR of negations):

$∼Q(x_1 )∨∼Q(x_2 )∨⋯$

That's a big OR of negated predicates = ∃x such that ∼Q(x).

Result: $∼(∀,x | Q(x) ) ≡ ∃x,| ∼Q(x)$ ✓

In words: "It's not true that all x have Q" = "there exists some x that fails Q."

#===========================

Negating ∃ → becomes ∀ with negated predicate

Start with $∃x, | Q(x) = Q(x_1 )∨Q(x_2 )∨⋯$

Negate it:

$∼(Q(x_1 )∨Q(x_2 )∨⋯)$

Apply De Morgan (negate OR → AND of negations):

$∼Q(x_1 )∧∼Q(x_2 )∧⋯$

That's a big AND of negated predicates = ∀x, ∼Q(x).

Result: $∼(∃,x | Q(x) ) ≡ ∀x,| ∼Q(x)$ ✓

In words: "There is no x with Q" = "every x fails Q."

#===========================

# vacuous truth, of universal statements:

// imagine a bowl, we put balls inside it

- 3 blue balls
- 1 gray ball

#if we say: "all balls in the bowl are blue" (universal)

then, we can negate this, by just finding one ball that is not blue (existential)

"there exists, a ball in bowl, such that, ball x is not blue (or is gray)"

### but, what if the bowl is (empty)

so, essentially we have

$\forall x \in ∅(empty\ set)\ | (empty\ AND)$

#so, we said that,

   universal is a big and, Q(1) and Q(2) and ...

   and existential, is a big or

now, there are identities:
   - and over empty set = true
   - or over empty set = false


$∀x∈∅, | Q(x)=(empty\ AND)=T $


$∃x ∈ ∅, | Q(x)=(empty\ OR)=F$

# so, universal/ and over (empty set) = true
# existential / or over (empty set) = false

# now if we apply de morgan law (negate)

# negate universal over empty set = !(true) = false
# when you negate universal, you get existential
# also, existential over empty set = false
$∼(∀x∈∅, Q(x)) \equiv \exists x, {\sim}Q(x)$

# existential/ or over empty set = false

$∼(∃x∈∅, Q(x))$
# negate existential over empty set = !(false) = true

# or $∀x∼Q(x)$ universal over empty set = true

===
# basically:
universal/and over empty set = true
!(universal over empty set) = existential over empty set = false

existential/or over empty set = false
!(existential over empty set) = !(false) = true

#===========================
#===========================

# contrapositive, converse, inverse of (universal conditionals)

Start with:

∀x ∈ D, P(x) → Q(x)

Its three variants are:
Form	                  Statement

Original	               ∀x, P(x) → Q(x)
Contrapositive	         ∀x, ∼Q(x) → ∼P(x)
Converse	               ∀x, Q(x) → P(x)
Inverse	               ∀x, ∼P(x) → ∼Q(x)

The transformation is applied to the conditional, while keeping the universal quantifier.

#===========================

Example 3.2.5

The original statement is:

"If a real number is greater than 2, then its square is greater than 4."

Let's formalize it:

$∀x ∈ R, (x > 2) → (x² > 4)$

Define:
- P(x): x > 2
- Q(x): x² > 4

Now let's construct all three variants.

A. Contrapositive

To get the contrapositive:
- Swap P and Q.
- Negate both.

So we get:

$∀x ∈ R, (x² ≤ 4) → (x ≤ 2)$

In English:

"If the square of a real number is less than or equal to 4, then the number is less than or equal to 2."

Notice that:
- Not (x² > 4) becomes x² ≤ 4.
- Not (x > 2) becomes x ≤ 2.

B. Converse

Swap the hypothesis and conclusion without negating either:

$∀x ∈ R, (x² > 4) → (x > 2)$

In English:

"If the square of a real number is greater than 4, then the number is greater than 2."

C. Inverse

Negate both predicates without swapping them:

$∀x ∈ R, (x ≤ 2) → (x² ≤ 4)$

In English:

"If a real number is less than or equal to 2, then its square is less than or equal to 4."
Which statements are logically equivalent?
This is the important part.

The original statement is true:

$∀x ∈ R, (x > 2) → (x² > 4)$

Its contrapositive is also true.

But its converse is false.

Why?

Take x = -3.

- x² = 9, which is greater than 4.
- But -3 is not greater than 2.

So we have a counterexample to the converse.

Its inverse is also false. For example, x = -3:

- x ≤ 2 is true.
- x² ≤ 4 is false.

Therefore:

Remember this relationship
Equivalent
$Original ↔ Contrapositive$

Not equivalent in general

$Original ↔ Converse$

Not equivalent in general

$Original ↔ Inverse$

The important point is that the original and contrapositive always have the same truth value, even when the domain contains many different elements.

The converse and inverse do not have that guarantee.

#===========================
#===========================

# the idea of sufficient and necessary

Let's first review the basic conditional:

P → Q
- P is sufficient for Q.
- Q is necessary for P.

Why?

If P is true, Q must follow. So P is enough to guarantee Q.

And if P is true, Q must also be true. So Q is required for P.

===
# Necessary and sufficient conditions for quantified statements

Phrase	                                 Equivalent conditional

P is a sufficient condition for Q	      ∀x, P(x) → Q(x)
P is a necessary condition for Q	         ∀x, Q(x) → P(x)
P only if Q	                              ∀x, P(x) → Q(x)

The textbook also expresses the necessary condition using its contrapositive:

∀x, ∼P(x) → ∼Q(x)

And "P only if Q" can also be written as:

∀x, ∼Q(x) → ∼P(x)

===
#attention:

P only if Q => p->q

P if Q => q->p

===
# this is the order:
left = sufficient $\to$ right = necessary

#===========================

# sufficient -> necessary

example:
if something is a square =>it must be a rectangle

if we have item x, from set {shapes}

if, square=true , then: rectangle must be true (necessary)

# but, we can not say this, the converse of it, is false

if, rectangle=true, then: square=true

meaning:
if, something is a rectangle, then: it must be a square

this, is false, it might be just a regular rectangle

===
#if, something is square, rectangle is (necessary), it has to be!!

#===========================

A. Squareness is a sufficient condition for rectangularity.

Let's identify the predicates:
- P(x): x is a square.
- Q(x): x is a rectangle.
Remember:

P is sufficient for Q means P → Q.

Therefore:

∀x, Square(x) → Rectangle(x)

In English:

"If a figure is a square, then it is a rectangle."

The statement says that being a square guarantees being a rectangle.

#===========================

B. Being at least 35 years old is a necessary condition for being President of the United States.

Let's identify the predicates:
- P(x): x is at least 35 years old.
- Q(x): x is President of the United States.
P is necessary for Q.

Therefore:

∀x, President(x) → AtLeast35(x)

In English:

"If a person is President of the United States, then that person is at least 35 years old."

The textbook also gives the contrapositive:

∀x, YoungerThan35(x) → NotPresident(x)

In English:

"If a person is younger than 35, then that person cannot be President of the United States."

Both versions express the same relationship.
A useful way to remember the difference
Suppose someone says:

"Having a password is necessary for logging in."

This means:
- Logging in requires having a password.
- If you successfully log in, you must have a password.
It does not mean that having a password guarantees successful login.

That would be a sufficient condition, and it is a different claim.

#===========================
#===========================

4. "Only if" with universal statements
Let's finish with Example 3.2.7.

The statement is:

"A product of two numbers is 0 only if one of the numbers is 0."

This is a classic mathematical statement.

The phrase only if is important.

Remember:

P only if Q

means:

P → Q

Let's identify the two predicates:
- P: The product of two numbers is 0.
- Q: At least one of the numbers is 0.
Therefore, the formal structure is:

∀a, ∀b, (a × b = 0) → (a = 0 ∨ b = 0)

In English:

"For every pair of numbers, if their product is zero, then at least one of them is zero."

The textbook also expresses this through the contrapositive:

∀a, ∀b, (a ≠ 0 ∧ b ≠ 0) → (a × b ≠ 0)

In English:

"If neither of two numbers is zero, then their product is not zero."

Both statements are equivalent.
Why does the textbook use the contrapositive?
Sometimes the contrapositive makes a statement easier to understand or prove.

For example, suppose we want to show that the product of two numbers cannot be zero when neither number is zero.

We can reason directly:
- If a is not zero and b is not zero,
- their product is not zero.
This is often a convenient way to express the property.

#===========================
#===========================
#===========================
#===========================
#===========================
#===========================
#===========================
#===========================
#===========================
#===========================
#===========================

-->
