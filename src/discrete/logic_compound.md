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



======================
======================
======================
======================

-->
