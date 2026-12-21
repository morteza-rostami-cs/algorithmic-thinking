// summations in algorithms

// 3*4 = 12
// so, 12 iterations
// O(n*m)
function foo(n: number = 3, m: number = 4): void {
  // 0, 1, 2
  for (let i = 0; i < n; i++) {
    // 0, 1, 2, 3
    for (let j = 0; j < m; j++) {
      console.log(i, j);
    }
  }
}

// foo();

// number of j iterations goes like this
// 1, 2, 3, 4 => +1 more iteration for j , as i goes up
// o(n^2)
function goo(n: number = 4): number {
  let count = 0;

  // 0, 1, 2, 3
  for (let i = 1; i <= n; i++) {
    // i=1, j=[1]
    // i=2, j=[1, 2]
    //  so, j depends on i , in each iteration, i grows
    for (let j = 1; j <= i; j++) {
      console.log(i, j);
      count++;
    }
  }
  return count;
}

// this is more like, (arithmetic sequence and series)
// 1 + 2 + 3 + 4 = 10

/*

$\sum_{i=1}^{4}i$

*/

// what happens as input gets very large?

// 1+2+3+...+n

/*
$$
S_n=\frac{n(a_1+a_n)}{2}
$$
n = is total number of elements

s_n = n(n+1) / 2

s_n = n^2 + n / 2

#  if we ignore constant +- and * /
# dominant term is o(n^2)

# it is not exactly n*n = n^2 
but,
n²/2, n², 5n² + 3n → all O(n²)

// again, we look at dominant term


Term	      Value
n²	         1,000,000
n	         1,000
(n²+n)/2	   500,500

#====
it is more like
i=0*j=0
i=1*j=1
2*j=2
3*j=3
4*j=4

it is not always, 4*4 => but the growth is still considered (quadratic)
*/

// so, a full n^2 => would be 4*4=16
console.log(goo(4)); //10

// if we change the number of iterations as we go,
// eg: start with n=16, meaning 16 loop
// at start i = 1
// then: in first loop, i = 2
// then: i = 4
// then: i = 8
// we our jumping forward, by a *2 at each loop
// so, we get to n=16 , going by log2(16) = 4
// so in 4 steps => instead of 16

// O(log n)
function jaw(n: number): number {
  const BASE = 2;

  // count iterations => or our exponent
  let exponent = 0;

  // start with 1
  // i*2 = at each step (i doubles)
  // so, we cutting the distance to 16 in half, each time
  // <= :: cause: we only stop at target, 8*2=16
  for (let i = 1; i <= n; i *= BASE) {
    console.log(i);
    exponent++;
  }
  return exponent;
}

console.log("=======");
console.log(jaw(16)); // 5 - 5step, cause first loop is 1
// but we actually do 2^4=16

// we get there, 2^4 = 16 =>or by log2(16)

// basically: in o(log n) time,
// we either jump forward by *2 to get to 16 sooner
// or jump back by /2 => to get to 1 sooner
// so, let's iteration, than actual n=input

// we could also go the other direction and jump back to 1, by /2

// o(log n)
function go_back(n: number): void {
  let count = 0;
  // loop until we hit 1
  while (n >= 1) {
    console.log(n);
    n = n / 2;
    count++;
  }

  console.log(count);
}

console.log("***");
//4, 2, 1, .5(stops)
go_back(4); // 3 steps to 1

// bottom line:
// if we have a fixed number of things to do, n=16 or an array with 16 elements
// if we jump forward by *2 , to get to 16
// or jump back by /2 , to get to 1

// all these are, o(log n)
// and we either do, i*2 or n/2
// i*2 => increases our loop variable
// n/2 => decreases the number of total loops

// and also, quadratic o(n^2)
// the inner loop gets wider as we go, 1, 2, 4, 8

// also, sum of arithmetic sequence => is related to quadratic n^2
// *2, multi. is repeated addition

/*
The arithmetic sequence itself grows linearly:

text
0, 2, 4, 6, 8, ...   →  aₙ = 2n   →  O(n)
But its sum grows quadratically:

text
S(n) = 0 + 2 + 4 + ... + 2(n-1) = n(n-1)   →  O(n²)

//===============

core idea:

multi. is repeated addition

so, in a quadratic sequence

0^2=0
1 - 0 = 1  ,from 0 to 1
1^2=1
4 - 1 = 3
2^2=4
9 - 4 = 5
3^2=9
16 - 9 = 7
4^2=16

# you see, each time we have to add +2 to our value, to get the next number in sequence

or:
4^2 => 4+4+4+4 =>add four to itself 4 times

now, summing arithmetic sequence (linear itself), but when you sum it => cause it goes up by +x , the sum becomes quadratic

constant = +2
0, 2, 4, 6, 8
  +2  +2 => repeated addition

so, when we sum => as we go , there is +2 more to count

hence:: quadratic

=================================
# fuck this is exponential !!!
1*2=2, 2*2=4, 4*2=8, 8*2=16
    +2  +2+2   +2+2     +2+2+2+2

exponential:
2^n

2^0=1
2^1=2
2^2=4
2^3=8

*/

// - When iterations increase by addition, we often get arithmetic sums.
// - When a variable repeatedly multiplies or divides, we often get logarithmic iteration counts.
// - When one loop is nested inside another, we need to calculate how many times the inner loop executes across all outer iterations.
