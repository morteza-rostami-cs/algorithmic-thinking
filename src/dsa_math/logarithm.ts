// learning about logarithm

// what is a logarithm?

// O(log n)

// 2^3 = 2*2*2 = 8

// what power/exponent to raise a (base 2) , to get 8
// or, how many times i should multi. 2 by itself to get 8
// log2(8) = 3
// read this as: log of 8 with base 2 is 3
// or: log base 2 of 8

// with sqrt => we are asking for the base
// square root was: sqrt(9) , ?^2 = 3

// but, with log => we are asking for exponent

// ================
// explain O(log n) and logarithm in general?

// with exponent, we can always start with a 1

// cause: non-zero^0 = 1

// so, 1*2=2, 2*2=4, 4*2=8 ....

// now, log is asking, if i give you 8 ,(with base being 2)
// how many times multi. 2 by itself, to get to 8

// so, 2*2*2 = 8, so, 3 times to get to 8

// now: we can also, go back to 1 from 8, by dividing!

// 8/2 = 4, 4/2=2, 2/2=1 => so, we are back at one, in 3 steps

// so, 3 steps to go to 8 and 3 steps to go back to 1

// and this is way algorithms that half the space, in each (step) => to go back to 1 => are O(log n)

// so, if you have a total of 8 elements in your array, and in each step/iteration, you divide 8 by 2, in 3 steps you are back at 1

// exactly. log₂(n) answers both:

// "How many times do I multiply 2 by itself to get n?" (2 × 2 × 2 = 8 → 3)

// "How many times do I divide n by 2 to get back to 1?" (8 → 4 → 2 → 1 → 3)

// converting exponent and log expressions:
// aᵇ = c
// logₐ(c) = b

//exercise time

// write a function, that takes 32 ,and returns
// returns, how many times we need to multi. 2 by itself, to get 32

// target = result of exponent func
// or think of it as input to log() , eg: 32
// we only pass, perfect square result, as target
function countMulti(target: number): number {
  const BASE = 2;

  // exponent can start from 1, non-zero^0=1
  let result = 1;
  // count the number of times we multiple by our base
  let count = 0;

  // 1*2=2, 2*2=4 , we stop at for
  while (result < target) {
    //  console.log(result);
    //  count, how many times we should multi. by base
    count++;
    // n*n = n^2
    result = result * BASE;
  }

  return count;
}

console.log(countMulti(4));
console.log(countMulti(16));
console.log(countMulti(32)); // exponent 5

// integer base 2 log
// this handles, log for prefect and non-prefect logs
// log2(32) = 5 , 2*2*2*2*2 = 32
// but, log2(20) = is somewhere between, 4 and 5
// cause log base2 of 20 is: 2^4 = 2*2*2*2=16 and 2^5=32
// so, the result for 20, sits somewhere between 4 and 5

console.log("==");
// o(log n)
function integerBase2Log(target: number): number | undefined {
  // log2(0) = undefined, cause: 2^x = 0 , there is no power of 2 that gives zero
  if (target === 0) return undefined;

  const BASE = 2;

  // start from 1, and do the exponent thing
  let result = 1;

  // each loop/iteration => is one exponent, going up, 1, 2, 3, 4
  let exponent = 0; // this is our exponent
  while (true) {
    console.log("res", result);

    // if prefect target found, eg: target=32
    //  also, 2^0=1 , so log2(1) = 0
    if (result === target) return exponent;

    // eg: target = 20
    // 4*4=16 < 20 => so keep going
    // if (result > target) break;

    const res = result * BASE;

    // check the value, if goes passed target, do not assign it
    // eg: 5*5=25, 25 > 20 => so go to else: return exponent=4
    if (res <= target) {
      // assign only if we our under or equal our target
      result = res;
      //count the number of times we multi. by 2
      exponent++;
    } else {
      // res > target
      // if we go go passed target, return old exponent, eg: return 4 instead of 5
      return exponent;
    }
  }

  //   console.log(result, count);
}

console.log(integerBase2Log(4)); //2
console.log(integerBase2Log(20)); //2

//bottom line =>

// o(2^n)

// exponential time => input doubles each iteration
// eg: recursive function like this

// this is like a tree, that it's branches time 2 each time we branch out
// 1 => 2 => 4 => 8 => 16
// we have to go through more frames, as we go
function exponential(n: number) {
  if (n === 0) {
    console.log("base");
    return;
  }

  exponential(n - 1);
  exponential(n - 1);
}

exponential(2); // 2^2 , 4 frames

// o(log n)
function logarithm(n: number): number {
  let count = 0;

  // we half the input, until n=1
  // go back from 8 to 1, by dividing by 2, in each step
  while (n > 1) {
    n = n / 2;
    // just count how many times we divide by 2, before reaching 1
    count++;
  }

  return count;
}

console.log(logarithm(8)); //3

// o(sqrt(n))
// square root time

// result: base^2 = result
// we want the base
function findSquareRoot(result: number): number {
  let base = 0;
  // assign this if we are not going passed target
  // let value = null; // result of n*n

  while (true) {
    // exact target found
    if (base * base === result) return base;

    // check: 4+1 * 4+1 = if passes 20, just return 4
    if ((base + 1) * (base + 1) > result) {
      console.log("passed--", base);
      // return old base, eg: 4*4=16
      return base;
    } else if (base * base <= result) {
      // increment only we we are not passing target
      base++;
    }
  }
}

console.log("==**");
// console.log(findSquareRoot(0));

// console.log(findSquareRoot(25));
console.log(findSquareRoot(20));

// ok, so, to find, log2(20) or going from 20 to 1 => we need 5 steps
// each step is divide by 2
// 20 => 10 => 5 => 2.5 => 1.25 =>  0.625
// 5 step to go bellow zero => then (round up)
// so, we land on 1

//============
//============
//============
//============
//============

// logarithm rules:

// get the exponents for each product, then add results
// Product rule:  logᵦ(xy) = logᵦ(x) + logᵦ(y)

// get exponents for quotient, then subtract results
// Quotient rule: logᵦ(x⁄y) = logᵦ(x) − logᵦ(y)

// Power rule:    logᵦ(xᵏ) = k·logᵦ(x)

// b > 0 and b != 1
// also log input must be positive

// so, log3(-27) is undefined
// cause, base is +3, and logarithm base, must be always positive
// and positive base, does not produce negative result
// 3*3*3 = +27

// product rule example
// log2(8 * 4) = log2(32) = 5

// also,
// log2(8) + log2(4) = 3 + 2 = 5
// so, we got the same thing!

//basically, we have this exponent rule: base^2 * base^3 = base^2+3

// now, in logarithm, we can just find exponent for each log, separately, and add them!! remember: log2(8) ,is just find the exponent ,that raised 2 to get us 8

//============

// Change-of-base formula:  logᵦ(x) = log(x) ⁄ log(b)

// Here, log can be any consistent logarithm base, including the natural logarithm.

// Example:  log₂(32) = ln(32) ⁄ ln(2)

// implement, change-of-base formula

//so, change of base formula => would work for any base
function logBase(input: number, base: number): number {
  // take base x log of input
  // take base x log of base
  // divide
  // and we actually calc the log of a number
  // Math.log() , here base is natural log
  return Math.log(input) / Math.log(base);
}

console.log(logBase(32, 2)); //5
console.log(logBase(81, 3)); //4
console.log(logBase(100, 10)); //2

// custom algo
// log2(8) => start = 1 => 1*2=2, 2*2=4, 4*2=8
// 8/2=4, 4/2=2, 2/2=1

{
  // divide towards 1, stop at 1
  function intLog2(n: number): number {
    const BASE = 2;
    let exponent = 0;
    // let result = 0

    // keep going as long as greater that 1
    while (n >= 2) {
      n = n / BASE;

      exponent++;
    }

    return exponent;
  }

  console.log("====");
  console.log(intLog2(16));
}

// linear vs logarithmic growth

// linear search

// worst-case, let say if the target is at the end of the array,
// for 100 input => 100 iterations

// O(n)
function linearSearch(arr: number[], target: number): number {
  // we go over each element and check against the target
  for (let i = 0; i < arr.length; i++) {
    // we return the index
    if (arr[i] === target) return i;
  }
  // item not found
  return -1;
}

console.log(linearSearch([1, 2, 3, 4], 4)); //3

//logarithmic growth

// binary search
// array, must be sorted!!!!
// O(log n) => each loop, eliminates half of the input elements, so it cuts the array in half each time!
function binarySearch(arr: number[], target: number): number {
  // calc midpoint, from a to b
  function midpoint(from: number, to: number): number {
    return Math.floor((to - from) / 2) + from;
  }

  // not found
  if (arr.length === 0) return -1;

  let left = 0;
  let right = arr.length - 1;
  let center = midpoint(right, left);

  // as long as left has not passed right
  while (left <= right) {
    const midVal = arr[center];

    // check target, return index
    if (midVal === target) return center;

    if (midVal < target) {
      // move left pointer to right, search bigger values
      // move to right
      // +1 , cause we has searched the current index
      left = center + 1;
    } else if (midVal > target) {
      // move to left
      right = center - 1;
    }

    // calc the new mid point
    center = midpoint(right, left);
  }

  // not found anything
  return -1;
}

console.log(binarySearch([1, 2, 3, 4, 5], 4));
console.log(binarySearch([1, 2, 3, 4, 5], 1));
