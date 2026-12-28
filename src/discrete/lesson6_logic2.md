<!--

# tautologies and contradictions

# tautology:

// so, p is true or p is not true
$p\ \lor \sim p$

// ~p :: is based on p, so, not(p), not a separate variable
// we are basically, plugin p into not(p) = ~p :: we do not have two variables here, just one p
p     ~p        $p\ \lor \sim p$
true   false   true or true
false  true    false or true

no matter what truth combo, you put it, it always comes out, as true

==================

# contradiction:

// p is true and p is not true
$p\ \land \sim p$

// p can be either, true or false (one variable) and ~p is just negating that p variable
p        ~p             $p\ \land \sim p$
------------------------------
true     false       true and false = false
false    true        false and true = false

# no matter what we input, we get false

# an example:

p = "the door is open"

#write tautology of it:
$p\ \lor \sim p$

// this will be always true
the door is open OR the door is not open => true or false = true

# write contradiction of it:
$p\ \land \sim p$

// this will be always false
the door is open AND the door is not open => true and false = false

==================

# in this section, we look at, p and it's tautology

let t stand for tautology ($p\ \lor \sim p$) => so,truth value is always T

and, p is our variable

#then, we do an AND between p and it's t

p     t        $p \land t$
T     T        T and T = true
F     T        F and T = false

#bottom line:
if, p and (something always true) = we leave p truth value (unchanged)

so, p is (logically equivalent) with p and t

$p∧t≡p$

==================

#next we do p and contradiction

let c be the contradiction $p\ \land \sim p$ , so, it is always False

and p is our variable

p     c        $p \land c$
T     F        T and F = false
F     F        F and F = false

// conclusion:

if we do, p and (something always false) = the whole is always false

therefore:
$p∧c≡c$
​
something and contradiction = false all the time

==================

// logical equivalence laws:

// this are symbols and variables and so on

p,q,r are statement variables.

t is a tautology, always true.

c is a contradiction, always false.
≡ means “is logically equivalent to.”
===========

// laws:

1. commutative laws - change the order

in an AND, OR statements =>changing order, does not change the truth value

$p \land q ≡ q \land p$

$p \lor q ≡ q \lor p$

2. associative laws: - order of grouping ,does not matter

​$$
(p \land q) \land r ≡ p \land (q \land r)
$$

$(p \lor q) \lor r ≡ p \lor (q \lor r)$

// all the connectors, must be the same

=====================

3. distributive laws - distribute one part across the others

// and over or
// distribute p and ,over q and r => keep the or in middle
$p \land (q \lor r) \equiv (p \land q) \lor (p \land r)$

example:
p = i study
q = i read
r = i take notes

$p \land (q \lor r)$
// i study and (i read or i take notes)
                  // means: i either read or take notes , or both, (true or true) = true

//the equivalent form:
$(p \land q) \lor (p \land r)$

(i study and i read) or (i study and take notes)

# the point is, i study and (either read or take notes or both)

// i study and read = true
// i study and take notes = true
// i study and read and take notes = true

// this is the same, just or over and
$p \lor (q \land r) \equiv (p \lor q) \land (p \lor r)$

==================

### 4. Identity laws — leave (p) unchanged

let t, be tautology , always true
let c, be contradiction, always false

// p and t = keeps the original value
$p \land t \equiv p$

// p or c = always false, when you get laid p with a contradiction
$p \lor c \equiv p$

==================

### 5. Negation laws — combine (p) with its opposite


// p OR it's negation = always true
$p\ \lor \sim p \equiv t$

// p AND it's negation = always false
$p \land \sim p \equiv c$

The first is always true; the second is always false.

=================

### 6. Double negative law


$\sim (\sim p) \equiv p$

Negating twice returns the original truth value.

==================

### 7. Idempotent laws — repeating a statement

$p \land p \equiv p\\$

$p \lor p \equiv p$

For example, “The door is open and the door is open” has the same truth value as “The door is open.”

==================
### 8. Universal bound laws

$p \lor t \equiv t\\$
$p \land c \equiv c$

An **or** statement with an always-true part is always true.
An **and** statement with an always-false part is always false.

===================
### 9. De Morgan’s laws

$ \sim(p \land q) \equiv \sim p \lor\sim q\\$

$ \sim(p \lor q) \equiv \sim p \land \sim q$

These let us move the negation inside by negating each component and changing **and** to **or**, or **or** to **and**.

==================
### 10. Absorption laws

$p \lor(p \land q) \equiv p\\$
$p \land(p \lor q) \equiv p$

Let’s think through the first one:

$p \lor(p \land q)$

- If (p) is true, the whole **or** statement is true.
- If (p) is false, then $(p \land q)$ is also false, so the whole statement is false.

Either way, the whole expression has the same truth value as (p).

=================
### 11. Negations of a tautology and a contradiction

// if negate, something always true => it becomes always false
$\sim t \equiv c\\$
// if negate, something always false => it becomes always true
$\sim c \equiv t$

Negating something always true makes it always false. Negating something always false makes it always true.

The book notes that its first five groups of laws form a core from which the others can be derived. These laws are connected with a mathematical structure called a **Boolean algebra**, which the book discusses later.

==================
==================
==================

-->
