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
//================
