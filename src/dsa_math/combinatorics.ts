// counting and combinatorics

// addition principle

// multiplication principle

// basic counting

// 🟧    🟧
// 2   *  2

// take coin flip for eg: head and tail
// so, each coin flip has 2 options
// if some choice has 2 options and another has 2 options
// total_outcome = 2 * 2 = 4

// {hh, ht, th, tt}
// size of set => |S| = 4

//================
// adding vs multiply

/*
# adding: OR

you have 
teas: 3 kinds
coffees: 2 kinds
juices: 4 kinds

t = {red tea, blue tea, black tea}
c = {hot coffee, sweet coffee}
j = {orange juice, banana juice, fruit juice, lemon j}

# pick one from set a or c or j

# you want exactly (one thing) out of any set => so, add the content of all sets

3 + 2 + 4 = 9

so, one thing => a tea OR a coffee OR a juice

# addition principle => is some kinda of counting principle
// if event A can happen m ways and event B can happen n ways,
// and they (can not happen both at once), then A or B can happen in m + n ways 

// =================

# multiplying (AND) cartesian product

#to make a new set
# pick one from each existing sets

eg:
you want a meal, pick one sandwich AND one drink

- sandwiches: 3 kinds, rice, pasta, meat
- drinks: 2 kinds, tea, orange juice

// grab from set a and b
// order does not matter, meaning: {a, b} === {b, a}, so, do not use a, b twice!
{rice, tea}
{rice, o juice}
{pasta, tea}
{pasta, o juice}
{meat, tea}
{meat, o juice}

# two places:

place 1     place 2
   3     *    2 =    6

# just multiply the options for each (place), to get all (outcomes)

3         🟧               🟧                🟧
2      🟧   🟧           🟧  🟧            🟧  🟧

so, 3 * 2 = 6 
*/

//================

// permutation:

// order does matter, so: {a, b} !== {b, a}
// so if we want a password, with 2 places

// and we need to pick from set {A, B, C}

// once we pick a letter we can not use it again
// first place has 3 choices
// second place has 2 choices

// --    --
// 3   * 2 = 6

// ab, ac, ba, bc, ca, cb

//================

// combination

// order does not matter,
// meaning: {a, b} == {b, a}

// so, you are picking a team

// {ali, joe, sara}

// 2 places for team

// --    --
// 3  *  2

// {ali, joe}, {ali, sara}, {joe, sara}
// we multi options, then divide by 2, to remove half of the possible outcomes, eg: {a,b} and {b,a}, one gets removed
// 2 * 3 /2 = 6/2 = 3

// =====
// the key thing is, by default (counting principle) assumes (permutation)
// meaning, order does matter, cause: places are distinct!!
//eg: _food_ and _drink_

// so, combination is an adjustment, to over counting, that happens with normal counting and permutation. cause: order does not matter and some of the outcomes are repeated twice!!

//================

/*
# food and drink example

f = {pizza, rice, soup} => 3 options
d = {tea, coffee} => 2 options

place 1     place 2
one food    once drink
3 options    2 options

3 * 2 = 6

first slot food and second slot drink
# so order automatically matters
{tea, pizza} is just invalid!

*/

//================

`
# now, in order for getting a permutation or combination,
# is also important:
# are we picking from same set VS different sets

# so, for combination order does not matter
# so, {a, b} == {b, a}

# but if we have 2 places

place1      place2
teammate    teammate

# bot slot must be from the same type,
# coming from the same set, to get the over count

{a, b, c} * {b, c}

then, we multiply (cartesian product)

# we get: {a, b} and {b, a}

# so, bottom line, if both sets have the same elements
# we get duplicates

# each element from first set, is multiplied into the other set elements
A = {a, b}, b = {a, b}

A * B ={(a,a), (a,b), (b,a), (b,b)}

#===================

# for combination, we might pick from one set for both places, or from two sets that have similar elements, eg: both have ali

#===================

now, if the places are different types, and we are drawing from different sets

place 1     place 2
food        drink

f = {pizza, soup, pasta}
d = {tea, juice}

{(pizza, tea), (pizza, juice), (soup, tea), ...} and so on

# you see, when multiply using (counting) , we do not get duplicates 

`;

/*
{a, b} × {a, b} = {(a,a), (a,b), (b,a), (b,b)} → 4 ordered pairs

Notice the duplicates in the unordered sense:

(a,b) and (b,a) are the same set {a, b}

So the unordered outcomes are: {a,a}, {a,b}, {b,b} → 3, not 4

That's the overcount you're describing. When the two sets overlap (or are the same set), the Cartesian product produces pairs that collapse into the same unordered result. ✓

# remember, for new set, we pick one from A and one from B
if the sets are disjoint, e.g. {a,b} × {x,y} = {(a,x),(a,y),(b,x),(b,y)} → 4 pairs, and no two collapse — because no element can appear in both slots, so swapping can never yield a valid pair. No duplicates possible. ✓

So the overcount isn't "duplicate elements" — it's "the same selection appearing in multiple orders." That's a precise distinction worth keeping.

#==========combination final test

1. Look at the slots and which sets they draw from
        ↓
2. Do the slots have the SAME role or DIFFERENT roles?
        ↓
3. Same role  → order doesn't matter → it's a combination → divide by k!
   Different roles → order matters → it's ordered → no division

# ask, can i swap the option in slot1 and slot2, and still get a valid pair??

eg:
food     drink

tea      pizza => invalid! no swap!

but:
teammate1      teammate2 =>same type of slot, both teammate
ali            sara => valid!
sara           ali => valid!

also, we draw from same set: {ali, joe, sara}
but at the same time, for teammate picking, order does not matter!

so, it is combination , divide by k!

*/

//================

// exercise: generate all combos of two arrays

const colors = ["red", "blue"];
const sizes = ["small", "large"];

// O(n * m)
// could be also quadratic, if n*n = n^2 => if outer and inner iterations are equal
function generateCombinations(
  first: string[], //first set
  second: string[], // second set
): [string, string][] {
  const results = [];

  // here is really permutation
  // why? cause: place1=color and place2=size
  // we pick from different sets
  // so, there will be no (overlap)
  // we just multiply, red.small, red.large, blue.small, blue.large
  for (let a of first) {
    for (let b of second) {
      // tuple
      const pair: [string, string] = [a, b];
      results.push(pair);
    }
  }
  return results;
}

console.log(generateCombinations(colors, sizes));

// to just the number of permutations, we can multiply the length of sets
// O(1)
function countPermutations(first: string[], second: string[]): number {
  // if their undefined or null
  if (!first || !second) return 0;
  return first.length * second.length;
}

console.log(countPermutations(colors, sizes)); // 2*2=4

//================

// factorial

// n! = n * (n-1) * (n-1)... * 1

// basically, start with 5
// subtract one each time and multiply with the previous value

// 5 * 4 * 3 * 2 * 1 = 120

// factorial of zero, 0! = 1

`
n! = n * (n-1)!

5! = 5 * 4!
4! = 4 * 3!
3! = 3 * 2!
      3 * 2 * 1

==============
#permutation and factorial

#eg:
we have 5 chairs in a row

and 5 people: {ali, sara, joe, jim, jane}

place1    place2   place3   place4   place5
5     *    4    *   3     *    2    *   1

# same person can, not sit in place1 and place2 at the same time.

# we want all the arrangement
# here order matters, so, sara, ali vs ali, sara
# we pick from same set, so there will be duplicates, like: {ali, sara} vs {sara, ali}

# also, start from 5, we do a (n-1), so, with each place choice, one option is eliminated!

# this is exactly factorial

5*4*3*2*1 = 5! = 120

===================

# partial permutations

# we have 5 people
# we have 3 chairs
# how many arrangements?

# basically we have less place than people
place1   place2   place3
5     *    4   *   3

5*4*3=60

# so, it is not a full 5!
# so, see we need to cut off 2*1

#if, n => is total people
# and, r => number of places

P(n, r) = n! / (n-r)!

# for example, 5 people and 3 chairs
# n=5 and r=3

P(n,r) = 5! / (5-3)!

5*4*3*2*1
---------  = 60
2! or 2*1

//P(n, r) = n! / (n − r)!

// this formula works, whether: r=n or r < n 

# so, sometimes, it is permutation, but we do not have enough places! so we divide by (n-r)! 


# also, if we are not doing (n-1), meaning remove each item from our set with each place_choice => we are not dealing with factorial at all, just multiplication rule!!

eg: 3 letter password, we can repeat letters

{a, b, c}

place1   place2   place3
3     *    3    *   3 = 27

for example:

a, a, b
a, a, c

# formula is n^k

# n = total elements in our set
# k = number of places

#so, 
nᵏ = 3³
vs
# just normal factorial
$n! = n * (n−1)! = 3×2×1$

# if we have less places than our total elements, then, this formula 

$\frac{n!}{(n−k)!} = 3×2×1$

`;

//================

// now, combinations, and factorial

/*
# eg: we have a set of 5 people: {al, ali, joe, sara, jake} 

# choose a committee of 3

place1  place2  place3
people  people  people

# places have the same type and we are picking from the same set
# so, there will be duplicates after multiplying
# something like: {al, joe} and {joe, al}

# but in or problem, order does not matter, a committee of 3
# so, {al, ali, sara} is same as  {sara, al, ali}

# so, we need to (count), but remove the duplicates, to get the combinations

place1  place2  place3
5    *    4   *  3     = 60

# so, here there are two things,
# - one, we have 3 places, so we need to cut 2*1 or 2!
# - second, it is combination, so we need to also divide to cut off the duplicates

so, formula is

$P(n, r) = \frac{n!}{r! \, (n - r)!}$

r! => removes duplicates
(n-r)! => cut off the places that we do not have, 2*1 etc..

*/

//================

// factorial pattern

`
3! = 3 * 2!
         *2*1

2! = 2 * 1!
        *1

1! = 1 * 0!
        *1

# so, 0! = 1 => for this pattern to work!
# as you see (starting from 1) each factorial is calculated by => multiplying by previous number factorial!!

#=================
# factorial formula

n! = n * (n-1)!

n = number of factorial we want, eg: 2!
(n-1)! => factorial of number before it, eg: 1!

eg:
2! = 2 * (2-1)! = 2 * 1 = 2
5! = 5 * (5-1)! = 5 * 4! = 5*4*3*2*1

# this idea is useful in recursive functions!! 4! can come from previous frame and so on

`;

//================

// factorial, using a loop

/**
 * o(n)
 * @param {number} n - take it's factorial, eg: 5!
 */
function factorial(n: number): number {
  // 0! = 1, and we start with that
  // 1! = 1 * 0!
  let result = 1;

  // loop from 1 to n and multi. by previous result
  // i starts at 1, cause: 1! = 1 * 0! = 1*1=1
  // if you multi. by zero, the whole thing goes to zero
  // include n, cause: 5! = 5 * 4!
  for (let i = 1; i <= n; i++) {
    // i= 1,2,3,4,5 (stop)
    result = result * i;
  }

  return result;
}

console.log(factorial(5)); //120
console.log(factorial(4)); //24

//================

/**
 * factorial using recursion
 * o(n) - each frame does n-1, 5,4,3,2,1,0 - so, have n calls,
 * as you increase n, output also increases linearly
 * @param {number} n - 5!
 */
function recursiveFactorial(n: number): number {
  // n! = n * (n-1)!
  // 5! = 5 * 4!
  // we need to go down, 5,4,3,2,1 (return: 1)

  // base case
  if (n === 0) return 1; // 0!=1

  // multi each frame n by (n-1)!
  // eg: if frame: n=2 => 2 * 1! = 2*1=2
  return n * recursiveFactorial(n - 1);
}

/*
2<= frame:n=2 1<= frame:n=1 1<= frame:n=0
*/

console.log("====");
console.log(recursiveFactorial(2));
console.log(recursiveFactorial(5)); //120
console.log(recursiveFactorial(4)); //2

//================
//================
//================
//================
