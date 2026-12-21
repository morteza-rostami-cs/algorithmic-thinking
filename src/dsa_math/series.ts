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

// geometric sequence

// we multi. by a constant, to get the next element

// *2
// 1, 2, 4, 8, 16, 32

// 1*2=2
// 2*2=4 ...

// and this is also what, exponential function: f(x)=2^x does!

// A geometric sequence is a sequence of numbers where we multiply each term by the same number to get the next term.

// r => constant multiplier => called (common ratio)

// we can get the ration, by dividing, a term by previous term

/*
$$
r=\frac{\text{Current term}}{\text{Previous term}}
$$
*/

// geometric sequence formula

/*
$a_n=a_1\times r^{n-1}$
*/
//we could get n term, (any index) in the sequence
// n => is just the index we want to get

// eg: ratio=2 , and the first term is 2

// get index 5
// a_5 = 2 * 2^(5-1) = 2 * 16 = 32

// geometric sequence in js

// we do, 1*2=2, 2*2=4 = , so there is accumulation
// but, O(n)
function geometricSequence(
  first_term: number,
  ratio: number,
  n: number, // number of elements in sequence
): number[] {
  const results = [];
  // current element
  let current = first_term; // start of our sequence

  // we need to do: current * ration = to get next element
  // O(n) => cause this loop runs n times
  for (let i = 0; i < n; i++) {
    results.push(current);
    // calc the next element
    current = current * ratio;
  }

  return results;
}
console.log(geometricSequence(1, 2, 6));

// generate powers of 2, 1*2, 2*2, 4*2 ...
// up to a certain limit
// this runs only once for each power of to, and we stop at limit
// if n = limit => we really go: O(log n)
// we multi. the accumulated value
// 1*2=2, 2*2=4, 4*2=8

/**
 * @param {number} limit - the result of exponent, not the index number in sequence
 */
function powers_of_two(limit: number): number[] {
  const BASE = 2;
  const res = [];
  // 2^0=1
  let current = 1;

  while (current <= limit) {
    res.push(current);
    current = current * BASE;
  }

  return res;
}
console.log(powers_of_two(32));

// ======================
// geometric series

// sum of a a geometric sequence

// eg: 1+2+4+8+16 = 31

// geometric series formula

/*
$$
S_n=a_1\frac{r^n-1}{r-1}
$$
*/

// s_n => sum of all elements
// a_1 => first term
// r => common ration, multiplier
// n => number of terms

// eg:
// first term a_1 = 1
// ration r= 2
// number of terms, n = 5

/*
$$
S_5=1\times\frac{2^5-1}{2-1}
$$
*/
// s_5 = 31

// geometric series in js

// O(n)
function geometricSum(first_term: number, ratio: number, n: number): number {
  let sum = 0;
  let current = first_term;

  for (let i = 0; i < n; i++) {
    // add terms of sequence
    sum = sum + current;
    // calc the next term
    current = current * ratio;
  }

  return sum;
}

console.log(geometricSum(1, 2, 5)); //31

// geometric series , using the formula
// O(1) - constant time
function geoSum(
  first_term: number,
  ratio: number,
  n: number, //number of elements
): number {
  // ration 1, a_1 * n
  if (ratio === 1) return first_term * n;

  let numerator = first_term * (ratio ** n - 1);
  let denominator = ratio - 1;

  return numerator / denominator;
}

console.log(geoSum(1, 2, 5)); //31

/*
Consider an algorithm that performs work in these amounts:
$$
1,\ 2,\ 4,\ 8,\ 16,\ \ldots,\ 2^{n-1}
$$

The total work is:
# you see how work grows by *2, as we loop
$$
1+2+4+8+\cdots+2^{n-1}
$$

Using the geometric series formula:
$$
S_n=\frac{2^n-1}{2-1}
$$

Therefore:
$$
S_n=2^n-1
$$

The dominant term is $(2^n)$, so the total work has complexity:
$$
\boxed{O(2^n)}
$$
# so time is exponential
*/

// =====================
// =====================
// =====================
