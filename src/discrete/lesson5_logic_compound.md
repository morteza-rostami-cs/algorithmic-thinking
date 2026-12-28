<!--

# the logic of compound statements

// logical statements

// argument
   # premises
   # conclusion

# premise (first)
jane ia a computer science major

# premise (second)
if: jane is a cs major:
   then: jane will take math 150

# conclusion
therefore:
   jane will take math 150

// conclusion, is the (claim), our argument, is trying to establish

# a valid argument:
   if: both premises are true,
   the conclusion, must be true

======================

#lets look at some arguments:

# premises:
p = "the program syntax is faulty" , either this
q = "program execution results in division by zero" or this
# conclusion:
r = "the computer generates an error message"

# argument's form
if p or q, then r
therefore, if not r, then, not p and not q

===
if x < -2 or x > 2, then x^2 > 4

therefore:
   - if x^2 is not greater than 4,
   - then, x is less than -2 and x is not greater than 2

// lets name our premises and conclusion:

p = x < -2
q = x > 2
r = x^2 > 4

#argument's form:
if p or q, then r
therefore, if not r, then not p and not q

======================

# we call this, a component statements:

p = "jane is a math major"
or
q = "jane is a cs major"
then
r = "jane will take math 150"

#argument's form:
if p or q, then r
therefore, not r, then not p and not q

======================



======================

# what is a statement?

a statement: (also called proposition)
   is a sentence that is either true or false, but not both

examples:

two + two = four
   - this is a statement! cause: has a definite truth value: true

two + two = five
   - statement, cause: has a definite truth value: FALSE

is two + two equal to four?
   - a question! so, not an statement

======================

# deductive logic:

# argument, is consisted of statements:

premise1: every human is mortal
premise2: socrates is human

conclusion: (therefore) socrates is mortal

======================

# where something is true or not, that is (content) of argument

# in logic we also care about the (form) of argument, and it's correctness.

premise1: if it rains, the ground gets wet
premise2: it is raining
therefore: the ground gets wet

===
premise1: if a number greater than 10, it is greater than 5
premise2: our number is greater than 10
therefore: our number is greater than 5

//so the correct argument form is:

if p, then q

p (is true)
therefore, q

===
// it can be also, things like
if p or z, then q

p or z, true
therefore q

#also, a valid argument, is one when:
   - its premises are true => conclusion must be true

#and, from an argument, we understand that, if conclusion follows the premises or not!
#it does not say whether ,premises are true in real world, or not!

#so, logic, is not about an statement being factually correct! in real world
#it just shows the valid format and reasoning.

======================

# statements and propositions:

// a statement or proposition:
// is a sentence that is either  true or false, but not both

examples:
2 + 2 = 4 (statement) true
the sky is blue (statement) can be true
close the door! (not a statement)

a statement, can be (false)
#has a definitive truth value
10 is smaller than 3

===
things like:

he is a student
or
x + y > 0

// these are not logic statements!

cause:
who is he, he can be any one, depending on who is he, it might be true or false

also, in x + y > 0
true or false, depends on values of x and y !!!

- If x = 1 and y = 2, it's true.
- If x = -1 and y = 0, it's false.

so, we can not definitively say, true or false, and not both

so, remember this:: a statement has (definitive truth value)

======================

# statement variables and logical form

// a statement variable, is a letter, such as (p, q, r) that represent an entire statement

eg:
p = "it is raining"
q = "the ground is wet"

if p, then q

======================

// our argument,
// p and q are premises, and r = conclusion
If (p or q), then r. → $(p ∨ q) → r$

// and this is, logically equivalent or contrapositive
//basically, the same thing, just flipped
// eg: if program does not throw any error, then, there no incorrect syntax and so on...

Therefore: If not r, then not p and not q. → ¬r → (¬p ∧ ¬q)

======================

//fundamental logical operators

# negation
   - not
   - reverse the truth value, of a statement

# conjunction
   - and
   - if: both statements are true: True, else: false

# disjunction
   - or
   - if: at least one statement is true: True, both false: False

======================

// negate, declares that, original statement is, false

symbol
$\sim$

p = "it is raining" ,true

$\sim p$ = "it is raining" , not p , false

//reverses, the truth value

p              $\sim p$
--             ---
True           False
False          True

# and it's most cases it (flip the sign)

p : 10 < 3 - false

not p: 10 is not < 3 , true

or: !(10 < 3) , which is: !(false) :: True

===
p: x > 5

# !(x > 5) => if: x <= 5 => !(false) =>so, True
not p: x <= 5

======================

# conjunction (AND)

# true and true = true
# true and false = false
# false and true = false
# false and false = false

===
some examples:

p = it is raining
q = it is cold

p and q
$p ∧ q$

            true           true
if it is raining AND it is cold: true

======================

# disjunction (or)

the disjunction of two statement is true => if, at least one of the statements is true

$\lor$

example:
p = it is raining
q = it is cold

p $\lor$ q

// it is raining of it is cold

true true = true
true false = true
false true = true
false false = false

======================

#translating english into logic:

// we use, (connectives) to combine (statements) into, (compound statement)

// so, compound statements, are made of smaller, statements

#for example

it is hot (AND) it is raining

===
eg:
english: "jim is tall (but) he is not heavy"

logic:
p = jim is tall
q = jim is heavy

// p and not(q)
$p \land \sim q$

===
eg:
english: it is (neither) hot (nor) sunny

logic:
h = it is hot
s = it is sunny

// so, not hot and not sunny
$\sim h\ \land \sim s$

======================

#example
p = the computer is running
q = the internet is connected

// the computer is running but the internet is not connected

$p \land \sim q$

// neither computer is running nor internet is connected

$\sim p \land \sim q$

//computer is not running but the internet is connected

$\sim p \land q$

======================

# understanding inequalities using AND and OR

//some math inequalities, are shorthand for compound logical statements

x <= 5

means:
x < 5 or x = 5

// so,
// and can show, overlap of two ranges
// or can show, union of two ranges

//or, in x <= 5 , union or a range x < 5 and x = 5 (constant)

// in logic we can write it like this:

$\boxed{x \leq 5 \iff (x<5)\lor(x=5)}$

so,x <=5 (if and only if) x < 5 or x = 5

// $⇔$ means, if and only if

======================

2 <= x <= 8

this is a and situation

2 <= x AND x <= 8

$(2\leq x)\land(x\leq 8)$

======================

# truth values and truth tables

Negation:
p	         ∼p
T	         F
F	         T
Conjunction:
p	q	p ∧ q
T	T	T
T	F	F
F	T	F
F	F	F
Disjunction:
p	q	p ∨ q
T	T	T
T	F	T
F	T	T
F	F	F

======================

# order of operations, in logic:

1. negation ~
#these have similar priority, so, () must be used
2. conjunction: $\land$ and disjunction $\lor$

examples:
p = true
q = false
$\sim p\land q$

!p(false) and (false) = false

eg:
p = true
q = false
$\sim(p\land q)$

!(true and false) => !(false) => (true)

===
#for and , or => use parenthesis ()

// so, first evaluate inside ()
$(p \land q) \lor r$

======================

# statement forms and evaluating compound statements

// so, an argument or proposition
// has a form
// and it is made of some (connectives, not, and, or) and some smaller statement
// and variables are just place holder for the statements

(p or q) and !(r)

===
#statement form

// three statement variables: p, q, r
// or operator $\lor$
// and operator $\land$
// negate operator $\sim$

eg:
p = The server is running.
q = The server is responding.
r = The server is offline.

(The server is running OR the server is responding)
AND
(the server is NOT offline).

======================

// exclusive or (XOR)

// normal or $\lor$ ,is inclusive, meaning: false or true = true , so, even if one side is true, the whole thing is TRUE

// what if we want, something like:
either a true or b true

// so, exactly one of the statement should be true

# so, exclusive or means:
   p or q, but not both

$p\oplus q$

p XOR q

#so, for exclusive or
true true = false (both can't be true, at the same time)
true false = true
false true = true
false false = false

#so, either a or b, and not both

// to represent xor, we do not need a new notation:
// we make it using or, and, negate

# (p or q) and !(p and p)

$\boxed{(p\lor q)\land\sim(p\land q)}$

$$
\boxed{p\oplus q=(p\lor q)\land\sim(p\land q)}
$$

======================

# truth table with 2 variables, will have 2*2=4 outcomes/rows

why?
cause, it is binary, false or true

so, each place, has 2 options

we have 2 variables,

it rains    ground is wet
t              t
f              t
t              f
f              f

// 4 possible outcomes!

so, 2^n => n = number of variables

======================
======================

// is it the same thing to say:
dogs bark and cats meow
vs
cats meow and dogs bark

To check this using logic, let

$$
p=\text{“Dogs bark”}, \qquad q=\text{“Cats meow.”}
$$

Then the two sentences have these forms:

$$
p\land q
\qquad\text{and}\qquad
q\land p.
$$

| $(p)$    | $(q)$    | $(p\land q)$       | $(q\land p)$ |
| ----- | ----- | ------------ | ------------ |
|  (T ) |  (T ) |  (T )        |  (T )        |
|  (T ) |  (F ) |  (F )        |  (F )        |
|  (F ) |  (T ) |  (F )        |  (F )        |
|  (F ) |  (F ) |  (F )        |  (F )        |

// then we can say $p \land q\ and\ q \land\ p $ are (logically equivalent)

$p∧q≡q∧p$
​
The symbol $≡$ means “is logically equivalent to.”

Two statement forms are logically equivalent when they have the same truth value for every possible combination of truth values of their variables.

==
example of logically equivalents:

$\boxed{\sim(\sim p)\equiv p}$

if, p=true
then, not(p) = false

then, not(not(p)), not(false) = true

so, not(not(p)) $\equiv$ p

#this is (double negative law), negate a statement twice, we are back at original

eg:
the door is open.
$\equiv$
it is not the case, that the door is not open.

======================

#example of not logically equivalent
$$
\sim(p\land q)
\qquad\text{and}\qquad
\sim p\land\sim q.
$$

#for proving their not equivalents:

//method 1: do their truth table

// method: give a concrete example

// even if we find, one example, that their not producing the same truth value (true, false), then their not equivalent

======================

# de morgan's law:

example:

p = john is tall
q = jim is redheaded

p $\land$ q

so, john is tall AND jim is redheaded

# if: true and true = true
else: false

// now, negate the entire statement:

# read as: it is not the case that (john is tall AND jim is redheaded)
$\sim (p \land q)$

!(true and true) = false
!(false and true) = true

===

# first de morgan law: negate AND

if, we say:
john is tall and jim is redheaded

// in order for this to be false, at least one of them must be false

p       q
----------
false true
or
true false

then, negating the whole thing, makes the thing true
~(false true) = true

or, we could say
!(p) or !(q) = true

meaning, if one of them is not true

so, you see then, these are equal

# first law
$$
\boxed{\sim(p\land q)=\sim p\lor\sim q}
$$
// so, !(p and q) = !p or !q

#these are logically equivalent

======================

// second de morgan law: negating or

# this is a reverse situation

the bus was late or tom's watch was slow

define as:

p = the bus was late
q = tom's watch was slow

so,
$p \lor q$

#there is only on situation, that original statement is false:

#both statements are false:
false or false = false

#now, negate the whole thing

bus was not late and tom's watch was not slow

#so, both are not true, then we negate that, so, we get: not late and not slow
~(p or q) , ~(false or false) = true

!(late=false) and !(slow=false) => true and true = true
#we could also say: ~p and ~q

$\boxed{\sim(p\lor q)=\sim p\land\sim q}$

# the only case that we can, negate the whole statement
# to say: he was not late and watch was not slow

p = F
q = F

p or q = F

#to negate the whole statement:
~(p or q) = !(false or false) = true

or

~p and ~q = !(false) and !(false) = true

===
#therefore:
these are logically equivalent, statements

$\boxed{\sim(p\lor q)\equiv\sim p\land\sim q}$

======================

This is what you should write in your notes.
De Morgan's Laws
First law — Negating AND

$\boxed{\sim(p\land q)\equiv\sim p\lor\sim q}$

NOT (p AND q) = NOT p OR NOT q

Second law — Negating OR

$\boxed{\sim(p\lor q)\equiv\sim p\land\sim q}$

NOT (p OR q) = NOT p AND NOT q

======================

# negating inequalities:

// when we negate an in-equality , it flips the sign

#if i say, "x is less than 2"

x < 2

# then, negate it and you get: "x is not less than 2"

x >= 2

//so, -inf ------ +2 -- 3 -- 4 -- +inf

if, not(x < 2) , then you are left with the rest,

x = 2 and x > 2

======================

# negate a compound inequality

// compound in-eq , is basically an AND situation

eg:
-1 < x <= 4

this is the same as:
-1 < x and (x = 4 or x < 4)

#step one: negate the and

===========
//for and , to be negated, we need:

# at least of of the statements should be false
!(false and true) = !(false) = true

// the idea is that,
eg:
it is raining and ground is wet
negate that, and we want this:
it is not raining and ground is not wet = true

basically, negate it and get true!!
==========

let's continue with this:
-1 < x <= 4
or
-1 < x and x <= 4

#morgan first law: ¬(P ∧ Q) ≡ ¬P ∨ ¬Q

// so, we can negate both inequalities and then change and to or

x <= -1 OR  x > 4

basically: for inequalities, we flip the sign

-1 < x ::becomes:: x <= -1

x <= 4 ::becomes:: x > 4

===
so, x = -1 , makes the original false
-1 < -1 = false

so, negating and here, !(false) or !(whatever), gives true

#again, the goal is to negate, and get true

this way we negate the whole argument:
so,
it is raining and ground is wet = true

becomes:

it is not raining and ground is not wet = true

======================

#this negation of inequalities, helps us to find the other part of a range!

for eg:
#we have some files, within this range of dates
$date 1≤file date≤date 2$

now, if we want files that are in any other date than this:, we can just simply negate this and, with morgan law

file_date < date1 or file_date > date2

======================
======================
======================
======================
======================
======================

-->
