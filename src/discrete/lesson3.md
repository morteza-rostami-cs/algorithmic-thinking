<!--

# sets and elements

# set of all integers from 1 to 100

I = {1, 2, 3, ..., 100}

# 57 is an elements of set I
57 ∈ I

# is not element of
$$
x \notin A
$$
# set-roster notation:

# list elements of a set, inside braces {}, this is called (set-roster-notation)

{1, 2, 3}

# for a long list ... , is read as, "and so forth"

{1, 2, 3, ..., 100} # 1 to 100

# set of: all positive integers (infinite)
{1, 2, 3, ...}

# as long as sets have the same elements, it's the (same set)

{1, 2, 3} == {3, 1, 2}

# also, duplicates, also does not matter
{1, 2, 3} == {1, 1, 2, 3, 3, 3}

# listing an element more than once => does not add new element.

# this is called (axiom of extension)
   - order does not matter
   - repetitions does not matter
   #still the same list

#===============

# different things
{0} !== 0

// a set with element zero and number zero

#===============

# a set also can have another set in it

{1, {1}} // length = 2 elements

#===============

# a family of sets

// a set whose members are (sets)

// eg: {{0}, {1,-1}, ...}

// so, we get something like this:

// for each nonnegative integer, meaning: 0,1,2,3,....+inf

// do this: {n, -n}

// this is just the template, {n, -n} we apply to each n value, as we loop, 0, 1, 2, 3, ...

so, we get
{0, -0} which is just {0} and we keep going

// our set family looks like this
{{0}, {1, -1}, {2, -2}, ...}

#a more formal notation:

for each nonnegative integer n, let: U_n = {n, -n}

then:
U_1 = {1, -1}
U_2 = {2, -2}
and so on...

# also, special case for {0, -0}
# Because 0 and −0 are the same number, U_0  has only one element.

#===============

# common sets of numbers:

Symbol	   Meaning
R	         The set of all real numbers
Z	         The set of all integers
Q	         The set of all rational numbers, or quotients of integers

Try identifying some elements

# -2 is element of integers
$−2∈Z,$

# 1/2 is element of rational numbers
$1/2∈Q,$

# sqrt(2) is element of real numbers
$√2∈R.$

#===============

# what are supper scripts?

// + - or "nonneg" =>they describe parts of a set

// restricts a set to it's, positive, negative, or nonnegative elements


is the set of positive real numbers, while

# set of positive real numbers
$\mathbb{R}^+$

# set of nonnegative, 0, 1, 2, 3,... integers
$\mathbb{Z}_{\text{nonneg}} = \{0, 1, 2, 3, 4, \dots\}$

#===============

<───────┬───────┬───────┬───────┬───────┬───────┬───────▶
       -3      -2      -1       0       1       2       3


# so, zero is neither positive or negative
# to it's right => positive real numbers
# to it's left => negative real numbers

# real number is vs imaginary or complex numbers

# between integers, eg: 0 to 1 , we have other real numbers, like: 2.3, .5, sqrt(2) and so on

# real numbers are (continuous)
   - there is not holes (undefined)
   - also, between 1 to 2, we have infinite smaller values, eg: 2.5

# but, discrete, means, we jump from 1 to 2 to 3 and so on, so, we have a set of values, {0, 1, 2, 3, ...} nothing in between

#===============

# set builder notation:



#===============

#===============
#===============
#===============
#===============
#===============
#===============
#===============
#===============
#===============

-->
