<!--

# arguments with quantified statements

#what is an argument?

some premises, followed by a conclusion

$p_1$

$p_2$

$\therefore C$

# a valid form of an argument, is when: all premises are true => then conclusion (must) hold true

# invalid form of an argument, is when: we find a row,(truth table), in which, all premises are true, but conclusion = false , this is what we call a (counterexample)

# sound argument:
valid and premises are actually (true) in the real world

===

#====================

# universal instantiation

// is a rule, that allows us to apply a universal statement to a particular object.

// if a (property), is true about all object in a set (in general), it must be true for a (specific) object in that set.

example:

premise1: all men are mortal
premise2: socrates is a man
conclusion: therefore: socrates is mortal

===

Universal statement

∀x, if Man(x) then Mortal(x).

Particular fact (must be true)

# socrates, is just an x element of set {all men}
Man(Socrates).

conclusion:
Mortal(socrates)

#This is universal instantiation: taking a general rule and applying it to a particular case.

#====================

Why is this important?

Think about mathematical theorems.

Suppose we know:

For all real numbers x, x² ≥ 0.

Now someone gives us the particular real number 5.

We can immediately conclude:

5² ≥ 0.

We don't need to prove the property again. The general statement already guarantees it.

This is one of the fundamental tools of deductive reasoning.

#====================

# universal instantiation in algebra

$r^{k+1} \times r$

# we need to simplify this:

// we also know, these general rules

# rules of exponents

# for all real numbers x, and all integers m and m
$x^m \times x^n = x^{m+n}$

# for all real numbers x
$x^1 = x$

// now, we simplify:
$r^{k+1} \times r$

step 1:

# we know this $x^1 = x$
so, replace r with $r^1$

# our expression becomes:
$r^{k+1} \times r^1$

# this is (universal instantiation), we picked a general rule, and applied it to a real number r

step 2:

# we know exponent multiplication rule
$xᵐ × xⁿ = xᵐ⁺ⁿ$

# and this works, for every real number x and every pair of integer exponents m and n

//so ,we write the base, and add the exponents

rᵏ⁺¹ × r¹ = r⁽ᵏ⁺¹⁾⁺¹

r⁽ᵏ⁺¹⁾⁺¹ = rᵏ⁺²

#this is the simplified result: rᵏ⁺²

# so, original = simplified
rᵏ⁺¹ × r = rᵏ⁺²

#====================

#====================

# universal modus ponens:

====
# what modus ponens, was?

$p→q, p ∴q$

===

Premise 1: If p happens, then q must happen. (a promise/conditional)
Premise 2: p happens. (the trigger fires)
Conclusion: Therefore q happens. (the promise delivers)

You're affirming the antecedent — asserting p — and the conditional guarantees q.

====
If it is raining, then the ground is wet. (p→q)

It is raining. (p)

Therefore, the ground is wet. (q) ✓

===
sufficient or antecedent or p
necessary or consequent or q

#====================

# universal modus ponens

Universal modus ponens applies the same idea to a universally quantified conditional statement.

Universal modus ponens

∀x, P(x) → Q(x)

P(a), for a particular a

Therefore:

Q(a)

===

english:

- every object x in our set, satisfies P also satisfies Q
- a particular object (a), satisfies P
- therefore, a satisfies Q

so, for every x in our set, if P(a) = true , then: Q(a) = must be true

# (universal instantiation)

for every x, if P(x)=true, then: Q(x)=true

now, a is an element of our set,
P(a) = true
so, Q(q) = is also true

===final form

$P(a) \to Q(a)$
$P(a)$ is true
$\therefore Q(a)$

# so, we generalize to some , particular element a

#====================

4. Example 3.4.1 — Recognizing universal modus ponens

The book gives us this argument:

1. If an integer is even, then its square is even.
2. k is a particular integer that is even.
3. Therefore, k² is even.
Let's translate it into formal notation.

First, define two predicates:
- E(x): x is an even integer.
- S(x): x² is even.
The first premise is a universal statement:

∀x, if E(x) then S(x).

The second premise:

E(k)

The conclusion:

S(k)

So the complete argument is:
∀x, E(x) → S(x)

E(k)

∴ S(k)

Does this argument have the form of universal modus ponens?

Yes.
- The universal premise tells us that every even integer has an even square.
- The second premise tells us that k is even.
- Therefore, k² must be even.
Valid argument

#====================

# prove this:

some of any two even integers is even

// use the universal modus ponens, to prove this

# this is a mathematical proof

// even integer

an int is even, if it is equal to: twice of some other integers

also, evenly divisible by 2, divide by 2 and no remainder

or, 2 must be a factor for this even integer

example:
6 = 2*3
10 = 2*5
20 = 4*10
and so on ...

# a formal statement:

#this is is the general rule:
an integer x is even, if and only if, there exists an integer k such that: x = 2k

# now, lets say (m) and (n) are even integers

// because, m is even, there must be some integer r , such that: m = 2r

###
so, we know r exists, so we just give it a name (r), this is (existential instantiation)
###

// cause, n is even, there must be some integer s, such that: n = 2s

// now can add m and n
m + n = 2r + 2s

// factor out 2
m + n = 2(r+s)

// since r and s are integers, their sum r+s is also an int
 #rule: adding 2 integers , create another integer

// so we can write it like this
t = r+s

therefore
m + n = 2t // this is the rule for even int, n = 2k

so, m + n is even

# and we proved it!

#====================

# universal modus tollens

// what was modus tollens?

$p \to q$
${\sim}q$
$\therefore, {\sim}p$

# premise1: if, p=true, then: q=true
# premise2: not q, meaning, q is false
# conclusion: p must be false

# cause: if we know q is false, then: p can not be true

===
now, universal modus tollens (modus tollens + universal)

#====================

Universal modus tollens

∀x, P(x) → Q(x)

∼Q(a), for a particular a

Therefore:

∼P(a)

#so, considering, for every element x, P must pass and Q must pass
#so, if particular x element (a) does not pass Q, then: it is also false for P

===
In ordinary language:
1. Every object satisfying P also satisfies Q.
2. A particular object a does not satisfy Q.
3. Therefore, a cannot satisfy P.

#====================

8. Example 3.4.3 — Recognizing universal modus tollens

The book gives us this argument:

1. All human beings are mortal.
2. Zeus is not mortal.
3. Therefore, Zeus is not human.
Let's translate it.

Define:
- H(x): x is human.
- M(x): x is mortal.
- Z: Zeus.
The first premise:

∀x, if H(x) then M(x).

The second premise:

∼M(Z)

The conclusion:

∼H(Z)

Our complete argument:
∀x, H(x) → M(x)

∼M(Z)

∴ ∼H(Z)

Let's check the structure.
- Every human is mortal.
- Zeus is not mortal.
- Therefore, Zeus cannot be human.
This is exactly universal modus tollens.
Valid argument

#====================

An argument form is valid if, whenever all its premises are true, its conclusion must also be true.

More formally:

No matter what particular predicates are substituted for the predicate symbols in the premises, if all the resulting premises are true, then the conclusion must also be true.

This is the same fundamental idea of validity we studied in Section 2.3.

The difference is that now our arguments contain quantified statements.

#====================
#====================

# using diagrams to test, argument validity

- A universal statement can be represented using sets.
- If every member of set A belongs to set B, draw A entirely inside B.
- An argument is valid if every diagram satisfying its premises also satisfies its conclusion.

#===
example:

"all integers are rational numbers"

- set A: integers
- set B: rational numbers

#so, all elements of integers, are inside rational numbers


∀x, if x is an integer, then x is rational.

so, let D be = all integers

Notice that the following two statements mean the same thing:
- ∀x ∈ D, Q(x)
- ∀x, if x belongs to D, then Q(x).

The first says that every member of D has property Q. The second expresses the same idea as a conditional statement.

#====================

# show argument validity, using a diagram

all human beings are mortal
zeus is not mortal
therefore: zeus is not a human being

is this valid or not?

step1:
represent the first premise

premise1: all human beings are mortal

set {humans} and set {mortals}

#and humans is fully inside mortals

┌─────────────────────────────┐
│           Mortals           │
│                             │
│     ┌─────────────────┐     │
│     │     Humans      │     │  zeus, is here!! some where outside
│     └─────────────────┘     │
│                             │
└─────────────────────────────┘

step2: represent the second premise

premise2: zeus is not mortal

# means: zeus, must be outside of the set mortals.

Because the human beings set is inside the mortals set, and Zeus is outside the mortals set, Zeus must also be outside the human beings set.

Therefore:
- Premise 1 is true.
- Premise 2 is true.
- The conclusion must be true.

===

- All P are Q.
- a is not Q.
- Therefore, a is not P.
The Zeus example is simply an application of universal modus tollens.

#====================

# example of invalid argument, (using diagram)

premise1: all human beings are mortal
premise2: felix is mortal
conclusion: therefore, felix is a human being

┌─────────────────────────────┐
│           Mortals           │
│                      f      │
│     ┌─────────────────┐     │
│     │     Humans    f │     │
│     └─────────────────┘     │
│                             │
└─────────────────────────────┘

#so, as you see, felix,  is mortal!!

# so, felix, can be:
   case1: inside mortals_outside_humans
   case2: or inside mortals_inside_humans

both cases, satisfy the premise2: felix is mortal

#but, case1: makes the conclusion (false), cause: felix can be a mortal dog

// although, both premises are true, conclusion = false (does not follow)

// therefore: the argument is (invalid)

#====================

# counterexample

The important lesson

To prove an argument invalid, you only need to find one possible situation where:
- All premises are true.
- The conclusion is false.

#====================

#====================

# example of (converse error)

first of all converse, is, when we swap statements, in a conditional

p->q

#converse
q->p

// converse error has this form:

1. ∀x, P(x) → Q(x)
2. Q(a)
3. Therefore, P(a). ❌

# to say, some particular x, called a => is true for Q, so, it needs to be true for P, also!!

# this is like saying:

square->rectangle

rectangle->square

#every square is a rectangle,
# not every rectangle is a square

===
In plain English:
1. If something has property P, it has property Q.
2. This particular thing has property Q.
3. Therefore, it has property P.

===
example

all human beings are mortal (p->q)
felix is mortal (q=true)
therefore, felix is human (p=true)

## conclusion, does not follow

we are actually, assuming the converse: q->p, we, want to go from q to p, which is an error!

#====================

#inverse error:

//inverse:

## The basic conditional

Morteza, let:

- $p$: “Something is human.”
- q: “It is mortal.”

The original statement is **$(p \to q)$**: “If it is human, then it is mortal.”

## The inverse

To form the **inverse**, put “not” on both parts:

$$
\neg p \to \neg q
$$

That says: “If it is **not human**, then it is **not mortal**.” This does not follow from $(p\to q)$. A dog, for example, is not human but is mortal.

A useful distinction: **inverse** means $(\neg p\to\neg q)$; **converse** means $(q\to p)$.

===
now, the inverse error

The inverse error has this form:

1. ∀x, P(x) → Q(x)
2. ∼P(a)
3. Therefore, ∼Q(a). ❌

In plain English:
1. If something has property P, it has property Q.
2. This particular thing does not have property P.
3. Therefore, it does not have property Q.

This is also invalid.

Why?
Consider:
If something is a human being, then it is mortal.

Now imagine something that is not human.

Can we conclude that it is not mortal?

No. It could be a dog, a cat, or another mortal animal.

Not being human does not mean not being mortal.

The inverse error assumes that the inverse of a conditional is logically equivalent to the original conditional.

But it isn't.

Recall the relationships:

Statement	            Form
-------------------------------
Conditional	            P → Q
Converse	               Q → P
Inverse	               ∼P → ∼Q
Contrapositive	         ∼Q → ∼P

The conditional and its contrapositive are logically equivalent. The converse and inverse are also equivalent to each other, but neither is generally equivalent to the original conditional.

#====================

6. Creating additional argument forms: Universal transitivity
In Section 2.3, we studied an argument form called transitivity.

Write this down:

Ordinary transitivity:
1. p → q
2. q → r
3. Therefore, p → r
The idea is simple:
- If P implies Q,
- and Q implies R,
- then P implies R.
We can extend this idea to universally quantified statements.
Universal transitivity
Write this down:
1. ∀x, P(x) → Q(x)
2. ∀x, Q(x) → R(x)
3. Therefore, ∀x, P(x) → R(x)
In plain English:
1. Everything with property P also has property Q.
2. Everything with property Q also has property R.
3. Therefore, everything with property P also has property R.
Why does this work?
Imagine taking an arbitrary object, x.

From the first premise:

If x has P, then x has Q.

From the second premise:

If x has Q, then x has R.

Therefore, if x has P, it must have R.

Since x was arbitrary, this applies to every object.

That's universal transitivity.

#====================

#====================

# abduction:
reasoning from (observations) to possible explanations

Abduction is a type of reasoning where we observe something and use it to suggest a possible explanation.

It is not deductively valid, but it can be useful for generating hypotheses.

===
Medical diagnosis example
Suppose a doctor knows:
If a person has pneumonia, then they have fever and chills, cough deeply, and feel exceptionally tired and miserable.

We can represent this as:

Pneumonia → Symptoms

Now suppose John has all those symptoms.

The doctor might reason:
- Pneumonia can cause these symptoms.
- John has these symptoms.
- Therefore, pneumonia might explain John's condition.
But notice the logical structure:
1. If P, then Q.
2. Q.
3. Therefore, perhaps P.
This is the converse error if treated as a deductive argument.

John might have another illness that causes the same symptoms.

So the doctor cannot conclude with certainty that John has pneumonia.

Instead, the doctor treats pneumonia as a possibility and performs further tests to gather more evidence.

#====================

Where is abduction used?
The textbook mentions two applications:
- Medical diagnosis.
- Computer programs called expert systems, which attempt to reproduce the reasoning of experts in a particular field.
Abduction is useful for generating possible explanations for observations.

It is not the same as deduction: deduction guarantees its conclusion when its premises are true, while abduction proposes an explanation that may need further investigation.

#====================
#====================

-->
