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

// =====================
// arithmetic series

// what is an arithmetic sequence?

// is a list of numbers, where we add the same number x
// to get from one element to the next
//eg: do a +2 each loop
// eg: 2, 4, 6, 8, 10

// what is an arithmetic series?

// it is just the sum of (arithmetic sequence)

// so, look at this
// 1, 2, 4, 6, 8
// there is a (common difference) +2 or -2
// 8 - 2 = 6
// you can always add to go forward, sub to go back

// add them up, to get (arithmetic series)
/*
$5+8+11+14+17=55$
*/

// arithmetic series formula

/*
$$
S_n=\frac{n(a_1+a_n)}{2}
$$
*/

// s_n => sum of all terms
// n() => number of terms
// a_1 => first term
// a_n => last term

// so, simply:
// add first term and last term
// multiply by n
// and divide by 2

// get the some of 1 to n (arithmetic sequence) +1
{
  /**
   * O(1), constant time
   * arithmetic series, is just the sum of arithmetic sequence
   * @returns {number} - arithmetic series
   */
  function sum_to_n(n: number): number {
    // from 1 to n => +1 for each item
    // and we just use the above formula
    return (n * (1 + n)) / 2;
  }

  console.log(sum_to_n(100)); //5050
}

// =====================
// =====================
// =====================
// =====================
