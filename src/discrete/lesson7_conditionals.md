<!--

# conditional statements:

# conditional statement, is a statement of the form:
$p → q$

read:
if p, then q

#it has two parts
- p is the hypothesis (also called the antecedent).
- q is the conclusion (also called the consequent).

#if the condition met ->conclusion follows

==============
# let's take an example, to understand, conditional:

promise: if you show up monday morning, then you will get the job.

- you show up => you get the job (promise was kept)
- you show up => don't get the job (promise was broken)

## this case was not covered by our conditional
- you don't show up =>  you get the job (this was never promised, has nothing to do with our conditional)

- do not show up => do not get job (promise was not broken)

============

#so, a conditional in logic, is false => only when
# p is true -> but q is false
# cause, if p is true , q has to follow

a conditional p -> q

- False, when p is true and q is false
- True, in all other cases

p       q         $p → q$
-----------------------
T       T          T
T       F         F  eg: showed up, no job (promise was broken)
F       T         T eg: you didn't show up, got job (this case was not covered, but vacuously true)
F        F        T eg: didn't show up, no job (vacuously true)

===============

# vacuously true conditionals
=============================

// a conditional is (vacuously true) when its, hypothesis/condition is false.

// how to know, if you will get the job or not? => if you never show up.

examples:

if 0=1, then 1=2

we know:
p: 0=1 -- false
q: 1=2 -- is also following the condition is false

#so, this is just normal conditional false -> false = true
#pay attention: that conditional is (true), cause: promise is: if 0 not equal q, then 1 not equal 2

===
let me open up a section here, and talk about: arguments vs conditionals

# argument with single premise:

it is raining, so: ground is wet

p=it is raining (premise)
q=ground is wet (conclusion)

assume p=true, then q=true = whole things is true
assume p=false, then q=false = whole things is false

====
# argument with multiple premises, (not,or,and)

p=it is raining
q=it is cold
r=must be winter

assume (p=true and q=true) :then: r = true

====

#conditional:

//if p, then q
p->q

#a conditional, does not clam, if, p or q are true or false

// it only says: "p can not be true, while q is false"

// or, you could put it this way,
   "if p is true, then q must be true"

#basically, q must follow after p =>then: we evaluate the whole thing to TRUE

#now, also, if p=false => it is (vacuously) true

#bottom line, a conditional is just a promise, mainly about: p=true q=false (can not happen)

table:

p=you show up at company
q=you will get the job

p     q        p->q        why
------------------------------
T     T          T         p true, q true -- promise
T     F          F         (forbidden) -- if p=true, q=can not be false
F     T          T         p=false, promise is not broken! but: vacuously true, cause: p did not happen
F     F          T         p=false, promise is not broken! vacuously true, cause: we do not know about the promise

so, the only (forbidden) case => if p=true, then, q=false (this is what a conditional forbid)

even, if p=false, q=true :: promise is not violated! so, vacuously true!

so, promise is: "if: ali shows up to work, then: he will get the job"

so, if (ali shows up)=true, then, (ali get the job)=must be true =>conditional, evaluate to true
and, if (ali shows up)=true, then, (ali did not get the job)=false =>conditional, evaluate to false

#=*************
a conditional, is equivalent of this logical statement+operatives

# not (p and not(q))
$¬(P ∧ ¬Q)$

// if p=true and q=false, negate that =>you get (true)

// so, promise was met => but, conclusion, did not follow

===

==============

# truth tables involving conditionals:

- Negation: ∼
- AND: ∧
- OR: ∨
- Conditional: →

The order of operations is:
1. Negation: ∼
2. AND and OR: ∧, ∨
3. Conditional: →

===
example:

$p\ \lor {\sim}q \to {\sim}p$

#order of operations:

#first
$(p\ \lor \sim q)$

#second
$(\sim p)$

#third
$→$

// so, do the conditional at the end

step 1

list outcomes of p and q (2 variables)

2^2 = 4 rows

step 2 -- calc the negations

p     q     ~p    ~q
--------------------
T     T     F     F
T     F     F     T
F     T     T     F
F     F     T     T

step 3 -- calc $p \lor \sim q$


p     q     ~p    ~q    $p \lor \sim q$
-------------------------------------
T     T     F     F     T
T     F     F     T     T
F     T     T     F     F
F     F     T     T     T

step 4 -- calc the conditional

$(p \lor \sim q) \to {\sim}p $

#a conditional is false , only when left=true and right=false (forbidden)

p     q     $p \lor {\sim} q$    ${\sim}p$      conditional_value
-----------------------------------------------
T     T     T        F        F (forbidden)
T     F     T        F        F -- condition=true and conclusion=false
F     T     F        T        T (vacuously true)
F     F     T        T        T  (promise fulfilled)

==============

==============

# conditional and logical equivalence:

#read: A is logically equivalent to B
$A ≡ B$

meaning: they produce the same truth table

===
# 1. division into cases

$(p ∨ q) → r ≡ (p → r) ∧ (q → r)$

p=if it's monday
q= if it's tuesday
r= the store is open

p or q -> r

// if one of them is true, promise r (is fulfilled) -- store is open
false or true = true -> true = conditional->true

now, (p->r) and (q->r) , simply means: both promises must hold

promise1-> if p, then r
promise2-> if q, then r

#final explanation
$(p ∨ q) → r ≡ (p → r) ∧ (q → r)$

the left side, (p or q) ->r =>says if p or q is true, then r must be true

the right side says => both paths, are available: p->r and q->r ,
eg:
if, it is monday, then, store is open
if, it is tuesday, then, store is open

now, it might be the case that, today is monday -> store is open , or the other way

===
"Both paths available" = (p → r) ∧ (q → r)
p → r: the route "if p, then r" is in place

q → r: the route "if q, then r" is in place

∧: both routes are in place at once

This is a statement about what's guaranteed, not about what actually occurs. "Both routes available" is a perfect reading of the conjunction.

===
Why that equals (p ∨ q) → r
On the left: "if either p or q, then r." That says: whichever of the two routes gets triggered, r follows.

On the right: "the p-route is available AND the q-route is available." That says: both routes are covered, so whichever one gets triggered, r follows.

Same guarantee, same forbidden case: the only way either side fails is if r is false while p or q is true — i.e., a trigger fires but no route delivers r.

Left fails exactly when: (p ∨ q) true and r false.

Right fails exactly when: one of the routes fails — (p true, r false) or (q true, r false) — which is the same thing.

==============

# another, equivalence

$p → q ≡ ∼p ∨ q$

p    q     p->q     ~p    ~p or q
T     F     F        F        F

p=show up
q= get a job

did show up -> didn't get a job, so, p->q = false

or

!(show up=true) or get job=false = false

#this is not a complete truth table => but, they do produce the same truth values

#so, as you see, we can convert conditional to: and, or, not and so on

==============

# the negation of a conditional

eg:
if: my car is in the repair shop:
   then: i can not get to class

p=my car is in repair shop
q=i can not get to class

if, p then, q
p->q

# the negation of a conditional
$∼(p → q) ≡ p ∧ ∼q$

# we know, that a conditional is false, only in exactly one case.
p= true
q= false
basically, when, condition=true and promise=false

# now, if you negate the promise , you effectively negated the conditional value
if, p=true, then, q=true => promise holds

$p ∧ ∼q$
p=my card is in repair shop
AND
~q=i can get to class

#so, when it comes to negating a (conditional) => think about the only one case that a conditional fails

that is, if p=true, then, q=false => promise broken!
so, condition=true and conclusion=false

// and, when it comes to negating a promise, we want to (brake the promise)!

#so, one more time going through the example:

original = $p \to q$

p = my car is in repair shop
q = i cannot get to class

promise: if p, then q

#the case that fail:
if p=true(car is in shop), then ~q=false(cannot go to class, becomes: i can go to class) => promise broken

====
// the case who breaks the promise is exactly:

condition=true, conclusion=false =>therefore: the promise/conditional = false

==============

#remember:

p=i can go to class

// also, it can hold a negative
p=i can not go to class

#negating, just flip the boolean value, true->false and false->true

# so, we do not have to put a positive statement in p variable !!

==============

# lets look at this one more time:

$p \to q \equiv {\sim}p \lor q$

// think about, the only case that fails the promise

p=true and q=false ,promise=false

now, put it in ~p or q

~(true) or false = false or false = false

so, you see, it holds

#lets try another row of it's truth table

p=false, q=true

~(false) or true = true or true = true

so, it does work!

==============

// so we said that, to negate a conditional, we have this formula, ${\sim}(p \to q) \equiv p \land {\sim}q$

# basically,
negate of a conditional, means:
// one case that promise broken
// or, a negation of a conditional equals = trigger happened AND conclusion failed.
eg:
my car is in repair shop = true
i did go to work = false

====

# now, lets say, we want to prove this
${\sim}(p \to q) \equiv p \land {\sim}q$

step 1:

$p \to q \equiv {\sim}p \lor q$

# this means:
// p can not be true, without q, cause: even if p=true , we negate it here !(true)=false, so, then, (q must be true), for the whole thing to be true
// so, again, we enforce, q must be true,
// which is the only case, conditional fails!
${\sim}p \lor q$

we use this format of conditional: ${\sim}p \lor q$ just cause it is easier to work with.

step 2:

then, we can negate! if $A \equiv B$ then, ${\sim}A \equiv {\sim}B$

so, both of these, mean, negate conditional
${\sim}(p \to q) \equiv {\sim}({\sim}p \lor q)$

step 3:

// negate an or = negate A and negate B
de morgan law: ${\sim}(A \lor B) \equiv {\sim}A \land {\sim}b$

# to negate, what is inside () ,which we have an or
// negate ~p and negate q
${\sim}({\sim}p \lor q)$

// or be comes and , and we negate both
~(~p) and ~q

${\sim}({\sim}p) \land {\sim}q$

step 4:
~(~p) => this is, double negation, which gives us the original, p

so, we are back at conditional p->q
$p \land {\sim}q$

==============

// other related forms of conditional

# the contrapositive

given a conditional

$p \to q$

//its contrapositive is:

${\sim}q \to {\sim}p$

so, if, not q, then not p

which makes sense, cause: if q=false , then p=true => then: promise breaks

# rule: a conditional and its contrapositive => are always logically equivalent
$p → q ≡ ∼q → ∼p$

=================
example:
===

p=ali can swim across the lake
q=ali can swim to the island

# original conditional
p->q

# its contrapositive:

1. negate the conclusion ~q
2. negate the hypothesis ~p
3. reverse their positions

~q -> ~p

if, ali can't swim to island, then,  ali cannot swim across the lake

=====
another quick example:
if, today is easter, then, tomorrow is monday

if, tomorrow is not monday, then, today is not easter

// basically,
if, negate the conclusion ~q => then, condition is also negated

so, q ~(false) -> p ~(true) =>this is the only case, that promise brakes again!!

==============

# the converse and the inverse:

// another way to fuck with conditional

Start with:

p → q

There are three important variations:

Form	         Symbolic expression
Original	      p → q
Contrapositive	∼q → ∼p
Converse	      q → p
Inverse	      ∼p → ∼q

==============

# converse

switching, hypothesis and conclusion

p->q

q->p

example:
if, ali can swim across the lake, then, ali can swim to the island

if, ali can swim to the island, then, ali can swim across the lake

# converse is not equivalent to original conditional

// in a conditional, this is possible
q=true and p=false

==============

# inverse

#negate both parts, without switching

original
p->q

inverse
~p -> ~q


example
if, ali can swim across the lake, then, ali can swim to the island

inverse:
if, ali cannot swim across the lake, then, ali cannot swim to the island

original is not equivalent, with the inverse


==============

7.3 Which ones are equivalent?
This is the important relationship from the book.
Write this down
1. Original and contrapositive are logically equivalent.

p → q ≡ ∼q → ∼p

2. Original and converse are not logically equivalent in general.

p → q ≢ q → p

3. Original and inverse are not logically equivalent in general.

p → q ≢ ∼p → ∼q

4. Converse and inverse are logically equivalent.

q → p ≡ ∼p → ∼q

The last relationship is easy to understand: the inverse of the original conditional is the contrapositive of its converse.

==============
==============
==============
==============
==============
==============
==============
==============
==============

-->
