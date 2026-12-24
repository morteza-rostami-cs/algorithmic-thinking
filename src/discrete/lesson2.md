<!--

# math statements:

# universal existential statements

=========================
# about :additive inverses

# two numbers, we can add to get zero

eg:
3 + (-3) = 0
-5 + 5 = 0
0 + 0 = 0

// for a to be additive inverse of a
a + b = 0
#=======================

#now example of universal and existential statements:

every real number has an (additive inverse)

# universal: cause: it says a property applies to "every real number"
# existential: cause: tells us one thing of something at least exists. "has an additive inverse"

now,
we could give things names:

let (r) be a rea number
let (s) be an additive inverse for (r)

// then we can rewrite it as
- for all real numbers r,
- there is a real number s
- [such that] s, is an additive inverse for r

r + s = 0

//and,
// s depends on r
r is positive => s is negative
r is negative => s is positive
r is zero => s is also zero

#=======================

# example: 1.1.3 : rewrite a universal existential statement

// every pot has a lid

# universal: every pot in our set
# existential: a lid exists for each pot

let P name a pot
let L name a lid

for all pots P, there is a lid L, such that L is a lid for P

#=======================

# Existential universal statements

eg:

// look for a positive integer, that is less than or equal to (every positive int)

1 <= 1, 1<=2, 1 <=3, ... so on

// so,
// 1 is:
// a positive int
// is less than or equal to every other positive int

#existential: it says an element with some prop, exists
   "there is a positive integer"

#universal: cause it defines this thing, in relation with a whole set of things
   "less that or equal to every positive int"
   - so, defines a prop. in relation to all positive integers.

let m, name of positive int
let n, be any positive int

- there is a positive int m,
- with property that for all positive integers n,
- m <= n

#only m = 1, works!

#=======================

# the difference between,
// universal, existential
vs
// existential, universal

eg: (universal, existential)
for all real numbers r, there is a real num s, such that s is an additive inverse for r.

so, here, s depends on r
so, every element in our {universal set}, has a different inverse.
eg:
   -5, +5
   4, -4

eg: (existential, universal)
there is a positive int m, such that, for all positive integers n, m <= n

// for all positive integers => m <= n
// so, it asserts, m exists
// and, the same m=1 , works for any n (universal set)

#=======================

# example: 1.1.4: rewrite an existential universal statement

- there is a person in my class
- who is at least as old as (every person) in my class

# existential: there is a person in class
# universal: person P is at least as old as, every other person in class

let P be a person in my class (existence of P is asserted)
let Q be any person in class

so,
// there is a person P in class, such that, for every person Q in class, P is at least as old as Q

#=======================

# limit of a sequence

// as you go further along the sequence,
// current term gets close to L

so, lets look at some example like 1/n

// does 1/n gets closer to zero, as a_n in {a_1, a_2, ..., a_n} moves along the sequence ?

a_n = 1/n -> 1/1, 1/2, 1/3, 1/4, 1/5, ... 1/a_n

# does this gets close to zero?

# basically, distance between our current term to L(limit), which here is (zero)

# now, we want to know after what N value, anything we pass, will gets use to a for eg: 0.1 distances to zero and so on.
# meaning: if n > N , then: distance is within 0.1 to zero
#eg: n > 50

# so, you get something like this

// for every positive distance ε,
// there is a so called (cut off) N
// such that:: for every term n
// if: n is passed(greater) N
// then: 1/n is within ε of 0

# or the math version of it:
∀ ε > 0, ∃ N such that ∀ n, if n > N, then |1/n − 0| < ε.

∀ => for every
ε => positive distance to zero, eg: 0.1 to zero
∃ => there is

# again, we have a set, {1/1, 1/2, ..., 1/n}
# and n is our current value, 1, 2, 3, 4, ...
# we want to know, after what N value, N is just a constant like N = 50 (number of our term, eg: 1, 2, 3, 4), every n that we put it, satisfies our (distance to zero condition)
# lets say the distance is: from 0.1 to 0
#so, something like: |0 - 1/n| < ε
# and ε => is just representing that distance, |0 - 0.1|

for example:
// get the term 1/n within 0.1 of zero
// after term number N = 50, every term is within 0.1 to zero

// algebra:

so, distance we want might be something like |0 - 0.1| = 0.1
and value of, 1/n to zero must be < distance

|1/n - 0| < d

# 1/n - 0 = 1/n
1/n < d

# then times both sides by n
1 < d*n

# then divide by d to solve for n
1/d < n or n > 1/d

so, for this distance, n must be greater than 1/d

now, for distance = 0.1

n > 1/0.1 = n > 10

so, 1/11, 1/12, 1/15 => all of this will create a distance within 0.1 of zero

#===
then we get to this:

// for all positive real numbers ε (distance) [universal]
// there is an integer N (constance value of n) [existential]
// such that: for all integers n
// if: n is greater than N [conditional]
// then: -ε < a_n - L < +ε (distance falls into this range)

eg: -0.5 < distance < +0.5

# about this:
-ε < a_n - L < +ε

a_n => n-th term of the sequence

L => the limit a constance (here zero)

a_n - L => distance from term to limit/zero
eg: 1/10 - 0 = 1/10

#double inequality
−ε < (something) < ε

it says: a_n - L is => between -ε and +ε
so, more that negatives ε and less than +ε

-ε 0 +ε

if ε=0.5

-0.5 value +0.5

# key thing is, 1/n is just one example here, so the following statement, is trying to cover all the other things. some might include +distance to zero and -distance to zero
-ε < a_n - L < +ε

# in case of 1/n it approaches only from + side

+ to zero

#=======================
#=======================
#=======================
#=======================
#=======================

-->
