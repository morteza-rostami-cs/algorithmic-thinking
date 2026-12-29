```text

# valid and invalid arguments:


# what is an argument?

it is a sequence of statements, consisting of:

- premises: statements we assume or know to be true
- conclusion: the statement, we want to establish true, based on premises

#argument conclusion symbol: $∴$ (comes before a conclusion)
#read as: "therefore"

===
#example

if socrates is a man, then socrates is mortal.
socrates is a man.
therefore, socrates is mortal.

define:
p = socrates is a man
q = socrates is mortal

so, the argument goes like this:

premise1: $p \to q$
#or, if p, then q (conditional)
# so basically, if socrates is a man -> it must be true, that he is mortal

premise2: $p$
#then, we say: it is true that, he is a man

conclusion:
$∴$ q
#so, he is mortal

================================

# so, the argument form is:

$p \to q$

$p$

$\therefore q$

====
p and q are just variables, we can replace with any statements:

p=it is raining
q=ground is wet

#argument:

if: it rains, then: ground gets wet.
it rains.
therefore: the ground gets wet.

================================

#now, what is a valid argument?

// argument is valid when: all its premises are (true) =>then: its conclusion (must) be true.

so, this is not valid:

- all premises (true)
- a (false) conclusion

#this is impossible!!

// so, valid does not mean, if premises are true =>then, we declare the conclusion true and move on.

// it means, if premises are true => conclusion must logically follow!

examples:

so, if we say:

- all humans are mortal
- socrates is a human
- therefore: he is mortal

here, conclusion does follow, cause: we can not find a case of a human that is not mortal.

but: something like this:

- all cats are animals
- socrates is mortal
- therefore, socrates is a cat

here, conclusion does not follow, cause: there are other mortal animals, like: dog, human,... so, socrates can be a dog.
even if, 2 premises are true.

#show it is invalid with a counter example

let socrates = dog

then:
all cats are animals = true
socrates is mortal = true
socrates is a cat = false (cause, he is a dog)

================================

# test argument validity

# to test argument form validity:

1. identify its premises and conclusion
2. construct a truth table for all the promises and the conclusion
3. find the rows where all premises are true. called (critical rows)
4. check the conclusion in those rows

##then,
if even one critical row, has a false conclusion, the argument is invalid
if every critical row, has a true conclusion, the argument is (valid)

=============

p → q

p

∴ q

Here is its truth table:

#we have two premises:
premise1: $p \to q$
premise2: $p$

p	q	p → q	   p	         Conclusion q
T	T	T	      T	         T              (critical row)
T	F	F	      T	         F
F	T	T	      F	         T
F	F	T	      F	         F

#so, in critical row, both premises are true and conclusion is true => so argument is true

================================

#more complicated example:

$p → (q ∨ ∼r)$

$q → (p ∧ r)$

$∴ p → r$

==
we have 3 variables, p, q, r

also, two premises:
$p → (q ∨ ∼r)$

$q → (p ∧ r)$

and our conclusion
$∴ p → r$

===
lets see what statements we have:
$q\ ∨ ∼r$ => means: q=true or r is false

$p\ ∧ r$ => means: p=true and r=true

$p \to r$ => means: if: p=true, then: r must be true

also, there are 3 variables: p, q, r
so, number of outcomes for truth table rows, is, 2^3=8 rows

#====
now, lets try a row

p=T, q=F, r=F

#first premise: True
p -> (q or ~r)

true -> (false or ~(false)=true)

true -> true

# second premise: True

q -> (p and r)

false -> (true and false)

false -> false (vacuously true)

# conclusion: False

p -> r

true -> false = false (in conditional, if condition=true, conclusion r must be true) , so the promise is false

==== we have this:
promise1: true
promise2: true
conclusion: false

#so, we found a critical row, that its conclusion false, so, the whole argument is (invalid)
even though, premises are true

# so, one counter example, can show the invalidity of an argument.

================================
// rules of inference:

// these are valid argument forms:

#rule1: modus ponens:

Modus Ponens — Affirming the antecedent

$p → q$

$p$

$∴ q$

in english:

if: p=true, then: q=must be true
now, p is true
therefore: q must be true

====
example:

if: i study, then: i pass the exam
i studied
therefore: i pass the exam

p= i study
q= i pass the exam

$p \to q$
$p$ :: we say p happened, i did study hard
$\therefore q $

# why this is a valid argument form:

cause:
first premise is a conditional, that says, if p is true, then: q must be true
second premise says, p happens to be true

so, if:
first premise = true
and
second premise = true

conclusion, must be true!

================================

validity does NOT depend on the actual truth values of p and q. Validity is purely about the form (the structure), not the content.

Modus ponens is valid no matter what p and q stand for — even if p is false, even if q is false, even if the premises are nonsense.

Validity asks: "IF the premises were true, would the conclusion have to be true?" It doesn't ask whether the premises are actually true.

================================

#so, there is a difference, between, validity and soundness!!

Example
If it's raining, the ground is wet.

It's raining.

Therefore the ground is wet.

Valid? Yes — modus ponens, structure forces it. ✓

Sound? Only if premises 1 and 2 are actually true (it really is raining, and rain really does wet the ground). If it's not raining, the argument is still valid but not sound.

And a silly one:

If pigs fly, then 2 + 2 = 5.

Pigs fly.

Therefore 2 + 2 = 5.

Valid? Yes — modus ponens! The form is valid.

Sound? No — premise 1 and 2 are false.

Validity doesn't care. That's the key point.

================================

The truth table IS the form, laid bare. Each row is one possible "world" the variables could be in. Checking all rows is checking the form's behavior across every possible assignment — that's exactly what "form" means here.

You're not asking "is p actually true in reality?" You're asking "could there be a situation where p, q, r have these values and the premises hold but the conclusion fails?" The truth table answers: yes (the T,F,F row). Therefore the form is invalid.

================================

## so, again, modus ponens => has a very specific shape, and only that shape, makes it valid!

## Modus ponens has a specific shape

**Modus ponens:**
1. $p \to q$
2. $p$
3. $\therefore q\$

Two premises:
a **conditional**
and
its **antecedent** asserted.
Conclusion: the **consequent**.

#this is not a modus ponens
## Your argument's shape

1. $p \to (q \lor \sim r)$
2. $q \to (p \land r)$
3. $\therefore p \to r$

This is **completely different**:

- Both premises are **conditionals** (neither asserts a bare fact like $p$).
- The conclusion is **also a conditional** $(p \to r)$, not a simple statement.
- There's no "assert the antecedent, get the consequent" move anywhere.

So it's **not modus ponens** — it's a more complex argument form (in fact, an **invalid** one, as your counterexample showed).
================================

# modus tollens

Modus Tollens — Denying the consequent

$p → q$

$∼q$

$∴ ∼p$

english:

1. if p is true, then q must be true
2. q is false
3. therefore: p must be false

example:

1. if zeus is human, then zeus is mortal
2. zeus is not mortal.
3. therefore, zeus is not human

define with logic:

p= zeus is human
q = zeus is mortal

p->q
~q
$\therefore\ \sim p$

========

# to understand this:

let zeus be = human

if, zeus is human, then: he must be mortal

but: second premise: says: zeus is not mortal.

so, there is a (contradiction):
   - zeus has to be mortal , to be human
   - zeus is not mortal
   - therefore: zeus, can not be a human

#this is also related to the idea of (contrapositive)

$p → q ≡ ∼q → ∼p$

so, if not q , then: not p

#this happens in modus tollens:

zeus is not mortal
therefore, zeus is not a human

================================

Rule 3: Generalization
Write this down:

There are two forms:

$p$

$∴ p ∨ q$

And:

$q$

$∴ p ∨ q$

In English:

If you know p is true, you can conclude that p OR q is true.

Why?

Because an OR statement is true as long as at least one side is true.

For example:
1. Anton is a junior.
2. Therefore, Anton is a junior or a senior.
We don't need to know whether Anton is a senior. We already know the first part is true, so the entire OR statement is true.

This rule is called generalization because we take a specific fact and turn it into a broader OR statement.

================================


Rule 4: Specialization
This is essentially the opposite direction.

Write this down:

There are two forms:

$p ∧ q$

$∴ p$

$And:$

$p ∧ q$

$∴ q$

In English:

If you know that p AND q are both true, you can conclude that p is true. You can also conclude that q is true.

For example:
1. Ana knows numerical analysis AND graph algorithms.
2. Therefore, Ana knows graph algorithms.
We simply take the particular fact we need from a larger statement.

================================

Rule 5: Elimination
Write this down:

There are two forms:

$p ∨ q$

$∼q$

$∴ p$

And:

$p ∨ q$

$∼p$

$∴ q$

In English:

If you know that either p or q is true, and you can rule out one possibility, the other must be true.

Example:
1. x − 3 = 0 OR x + 2 = 0.
2. x is not negative.
3. Therefore, x − 3 = 0.
Let's see why.

The two possibilities are:
- x = 3
- x = −2
We know x is not negative, so x cannot be −2.

Therefore, x must be 3.

This is elimination.

================================

Rule 6: Transitivity
Write this down:

$p → q$

$q → r$

$∴ p → r$

This is similar to a chain.

If p implies q, and q implies r, then p implies r.

Example:
1. If a number is divisible by 18, then it is divisible by 9.
2. If a number is divisible by 9, then the sum of its digits is divisible by 9.
3. Therefore, if a number is divisible by 18, then the sum of its digits is divisible by 9.
We simply connect the two conditional statements.

Think of it like this:
p

Starting condition

p → q

q

Intermediate condition

q → r

r

Final condition

Therefore: p → r

================================

# this one is about, going to the same (conclusion), from two different paths, whichever is open!

Rule 7: Proof by Division into Cases
This rule is especially useful in mathematics.

Write this down:

$p ∨ q$

$p → r$

$q → r$

$∴ r$

In English:
1. Either p or q is true.
2. If p is true, r is true.
3. If q is true, r is also true.
4. Therefore, r must be true.
Why?

Because we know at least one of p or q is true. Whichever one is true, it leads to r.
Example 2.3.7: A Nonzero Real Number
The book uses this property of real numbers:

Every nonzero real number is either positive or negative.

Suppose x is a nonzero real number.

We know:

x is positive ∨ x is negative

We also know:
- If x is positive, then x² is greater than 0.
- If x is negative, then x² is greater than 0.
Let's define:
- p = x is positive.
- q = x is negative.
- r = x² > 0.
Our argument becomes:

p ∨ q

p → r

q → r

∴ r

Therefore:

x² > 0

Notice how we didn't need to know whether x was positive or negative. Both possibilities lead to the same conclusion.

That's the power of division into cases.
================================



================================
================================
================================

```
