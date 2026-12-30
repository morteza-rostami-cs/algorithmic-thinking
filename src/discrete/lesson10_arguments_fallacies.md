<!--

# valid arguments

# fallacies, soundness, and proof by contradiction

=======================

# fallacies: (when reasoning goes wrong)

// a fallacy: is an error in reasoning, that produces an (invalid) argument.

#common fallacies:

- Using ambiguous premises as if they were unambiguous.
- Assuming what you are trying to prove instead of deriving it from the premises.
- Jumping to a conclusion without adequate grounds.

====
# fallacy: converse error

#so, a valid argument form is, modus ponens: $p \to q,\ p,\ \therefore q$

#but our fallacy here is: $p \to q,\ q,\ \therefore p$

so, q = consequent
and
p = antecedent

# this fallacy is called: affirming the consequent (q) -- it is the (converse error)

#so, we are assuming q=true , so p=must be true

======
let me open a small section here, and talk about p->q vs q->p (converse)
*************

# when we say:
p->q

this means:
- if: p=true, then: q must be true
- also, we can say, q must be true, for p to be true

but,
when we say:
q->p

this is the converse of that,
- if: q=true, then: p must be true

sufficient --- necessary
   q               p

so, even when we say: q must be true, for p to be true,
this is just looking at p->q , from the other side

# do not mix it up with q->p

====

Why the confusion arises
The phrase "q must be true for p to be true" can be read two ways:

Necessary condition reading (correct): p → q. "If p is true, q is true." ✅

Sufficient condition reading (incorrect): q → p. "If q is true, p is true." ❌

English "must" is slippery. "For p to be true, q must be true" means q is required whenever p holds — that's p → q. It does not mean that q's being true guarantees p.

====
now back to fallacy: converse error

# this is the fallacy:
=====
p->q

q

therefore: p
=====

lets look at a correct example of , modus ponens:

p = zeke is a cheater
q = zeke sits in the back row

modus ponens argument:

$p \to q$
#if: zeke is a cheater, then: zeke sits in the back row. (conditional)
   # site in back row = must be true, if, he is a cheater

$p$
# zeke is a cheater. (set this to true)

$\therefore q$
# therefore: zeke sits in the back row

Truth table for modus ponens

premise1: p->q
premise2: p

if, both true, and conclusion is False => invalid argument

p	q	p→q p	   ∴ q
T	T	T	 T	   T✓
T	F	F	 T	   F
F	T	T	 F	   T
F	F	T	 F	   F

Check for a critical row (both premises T, conclusion F):

Row 1: premises T, T → conclusion T. No violation.

Row 2: premise 1 is F (not both premises true) → doesn't count.

Row 3: premise 2 is F → doesn't count.

Row 4: premise 2 is F → doesn't count.

No row has both premises true and conclusion false. → Valid ✓

=======================

// now, fallacy, converse error

p = ali is a cheater
q = ali sits in the back row


$p \to q$
# if, ali is a cheater, then: he sits in the back row

$q$
# ali sits in the back row.

$\therefore p$
# therefore: he is a cheater

==
our first premise is: cheater->sits in back row

then, we say q is true

and, we go $q \to p$ (which is the converse)

so, can't go, sits_back_row->cheater , while our first promise, is p->q

=========
now truth table

Truth table for the converse error (invalid)
p	q	p→q	q	∴ p
T	T	T	   T	T
T	F	F	   F	T
F	T	T	   T	F ← critical row
F	F	T	   F	F

Critical row: p = F, q = T.

Premise 1:
F→T = T ✓

Premise 2: q = T ✓

Conclusion: p = F (invalid) ✗

Both premises true, conclusion false → invalid ✗

=======================

=======================

# inverse error:

Inverse error — denying the antecedent

Now consider another argument:

1. If interest rates are going up, stock market prices will go down.
2. Interest rates are not going up.
3. Therefore, stock market prices will not go down.

Represent it:

- p = Interest rates are going up.
- q = Stock market prices will go down.

The argument becomes:

$p → q$
# if: interest goes up, then: stock goes down

$∼p$
# interest is not going up

$∴ ∼q$
# therefore: stock is not going down

===
first of all, ${\sim}p \to {\sim}q$ this is contrapositive of $q \to p$

but, our first premise is: p->q

also, first premise: tells us, what happens, when interest goes up

stock, might go down, for other reasons!

=======================

Valid form	Invalid form
Modus ponens: $p → q, p, ∴ q$	Converse error: $p → q, q, ∴ p$
Modus tollens: $p → q, ∼q, ∴ ∼p$	Inverse error: $p → q, ∼p, ∴ ∼q$

=======================

# truth and validity , are different things:

# validity: describes the (logical form) of an argument.

# truth: describes the individual statements, basically: variables with actual truth values

===
# a valid form is simply about this:
if all premises are true =>then: conclusion must be also true

so, true, true, false (invalid)

=======================

here, in this example , the form is valid

If John Lennon was a rock star,
then John Lennon had red hair.

John Lennon was a rock star.

∴ John Lennon had red hair.

$p \to q$
$p$

$\therefore q$

# a valid argument!

# but, first premise is false

rock_star->red_headed

# john was not a rock star
# so, conclusion is false

=======================

# this one, has invalid form, even new york has tall buildings and it is a big city

If New York is a big city,
then New York has tall buildings.

New York has tall buildings.

∴ New York is a big city.

big_city->tall_building

not the same as

tall_building->big_city

#these are different arrows, in fact (converse) of each other (converse error)

===
#lets do this example properly:

define:
p = new york is a big city
q = new york has tall buildings

step 2: translate english to statements (argument)

# big_city->tall_building
$p \to q$

# new york has tall buildings
$q$

# therefore, new york is a big city,
$\therefore p$

so, this is (converse error)

===
#its truth table:

Truth table for the form

premise1: p->q
premise2: q

p	q	p → q	   q	∴ p
T	T	T	      T	T
T	F	F	      F	T
F	T	T	      T	F ← critical row
F	F	T	      F	F

#one critical row, true, true, false => makes the form invalid

#although, conclusion can be true, in the first row

=======================


=======================

#sound arguments:

an argument is sound, (if and only if):

   - it is valid
   - all its premises are true

so, sound argument:

valid + all premises (variables) are true

   ** conclusion, is guaranteed to be true

=======================

# an argument that is not sound called (unsound)

=======================

# the contradiction rule:

// lets say we have an statement, p
// and we want to prove, p is true

# we can set an argument like this
${\sim}p \to c\ ,\ \therefore p$

# c = is a contradiction, always false $p \land {\sim}p$ (p and not p)
   - p can not be true and false at the same time

#now, this is a conditional: ${\sim}p \to c$

so, c must be true, for ~p to be true
or
~p , must be false, the our argument is (vacuously true)

so,
~p(condition)       c (conclusion)        promise
true                 true(impossible)     true (this is not possible, cause: c is a contradiction)
true                 false                false (forbidden)
false                true(impossible)     true (vacuously) (not possible)
false                false                true (vacuously)  <= so, this is the only case you left with

and, p=true , then, ~(p) = false
=>so, then: our first promise ${\sim}p \to c$ can only be true, if p=true

#this is why, here we can say, conclusion: p=true
${\sim}p \to c\ ,\ \therefore p$

## rows: 1 and 3 => c , can not be true, c= always false, i just wrote it that way, to show a regular conditional.

=======================

Row 1 (T → T): the conditional is true — but this row is impossible because c can never be true. So it never actually occurs.

Row 2 (T → F): the conditional is false — this is the forbidden row. If this occurred, the premise would fail.

Row 3 (F → T): conditional is true (vacuously) — impossible because c can't be true.

## this is the row, that if p=true =:: can make our argument, true (and we prove by contradiction)
Row 4 (F → F): conditional is true (vacuously) — the only row that can actually occur, and here

∼p is false, i.e.
p is true.

=======================

You said: "c must be true, for ~p to be true."

More precisely: for the conditional

∼p→c to be true when

∼p is true, c would have to be true — but c is always false, so that case can't happen.
Hence ∼p must be false for the premise to hold. Same conclusion, just cleaner phrasing.

=======================

The premise

∼p→c can only be true when p is true (because c is always false, so the only way the implication survives is a false antecedent).

Therefore, from the premise, p follows.

That's why "assume∼p,
derive a contradiction,
conclude p is a valid argument form.

=======================

=======================

# a logic puzzle -- knights and knaves

- there are two types of people on an island:

   - knights: always tell the truth
   - knaves: always lie

you meet two people: A and B

they say:

A: B is a knight

B: A and i are of opposite types

the question:
are A and B, each one, nights or knaves?

step1:
make an assumption:

let A be a (knight)

now,

A is a night.
knights always tell the truth.
therefore: A's statement must be (true)

A says: B is a knight.
therefore: B is a knight.

step2:
follow the consequences

now, that we know, B is a knight.

knight, statements must always be true,
therefore: B's statement must also be true.

B says: A and B are of opposite types.
therefore: A and B are of opposite types.

step3:
find the contradiction

A is a knight

B is a knight

B says: they are of opposite types

### this is a (contradiction)
   both these 2 things can not be true, at the same time:
      - A and B are both knights
      - A and B are of the opposite types

step4:
reject the assumption!!

we originally, assumed: A is a knight

that assumption, let to contradiction

therefore by (contradiction rule) :: A is not a knight

since, on the island, everyone is either, a knight or knave

therefore:
A is a knave

step5:
now, we continue to find B's type

A is a knave, therefore: A's statement is false (always lie)

A said:
B is a knight

so,
B is not a knight (A lied)

so,
everyone is either, knight or nave

so,
B is also a knave

also, B statement also false
B said: A and B are of opposite types

so,
A = knave
B = knave

==========
so, this is (proof by contradiction)

we make an assumption,
we go until hit a contradiction,
we eliminated that (assumption) and adopt it's opposite(negate)

then continue the get it right!

=======================
=======================
=======================
=======================
=======================
=======================
=======================
=======================
=======================
=======================

-->
