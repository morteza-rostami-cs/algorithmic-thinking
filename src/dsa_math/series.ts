// summations and series

// Σᵢ₌₁ⁿ aᵢ

// Σᵢ₌₁⁵ i = 1+2+3+4+5 = 15

// sigma
// Σ

// $$ \sum_{i=1}^{5} i $$

/*
$$
\sum_{i=1}^{5} i = 1+2+3+4+5=15
$$
*/

//$\sum$

// this sigma thing, just means
// start at i=1
// go up to 5
// and add up each element

// i=1 => start value
// 5 => end value (included)
// i (on right side) => what we add each time,
// (so, a variable that changes each loop, 1, 2, 3, ...)

/*
$$
\sum_{i=1}^{4} 2i
$$
*/
// this one, we do 2*i , in each loop
// and also right side 2i => tells us, what to do in each loop

/*
$$
\sum_{i=1}^{3} 5
=5+5+5=15
$$
*/
// this want, we have a constant 5, no variable is used!

/*
$$\sum_{i=1}^{4} i^2
=1^2+2^2+3^2+4^2
=30$$
*/

/*
$$
\sum_{i=1}^{n} i
$$
*/
// lets implement this in js

// O(n)
function sum_to_n(n: number): number {
  let sum = 0;

  // n is includes (end)
  for (let i = 1; i <= n; i++) {
    sum = sum + i;
  }

  return sum;
}

console.log(sum_to_n(5)); //15
