// exponential functions

// exponential: power of 2 => 2^n

/**
 * exponential 2^n , powers of 2
 * 2 * 2 * 2 ...
 */
function powerOfTwo(n: number): number {
  if (n < 0) throw new Error("exponent must be positive");

  // start with 1
  let result = 1;

  // we multi by 2, n times
  for (let i = 0; i < n; i++) {
    // accumulate in result,
    // so, the previous, 2*2 = 4 then is multi by another 2 => 2*2=4 *2 = 8
    result = result * 2;
  }

  return result;
}

console.log(powerOfTwo(4)); // 16

/**
 * return an array, containing all powers of 2, up to n exponent
 */
function generatePowersOfTwo(n: number): number[] {
  if (n < 0) throw new Error("exponent must be positive");

  const results = []; //eg: 2*2=4 and ...

  //   2^0= 1, then: 2^1=2...
  // start with 1, cause: 2^0=1
  let current = 1; // start with 1*2 =2, 2*2=4 and ...

  // n = our exponent
  // n, goes up by 1
  // as n goes up by 1, output gets multiplied by base 2, one more time, in each iteration
  // and we accumulate
  for (let i = 0; i < n; i++) {
    //push result
    results.push(current);
    // next
    current = current * 2;
  }

  return results;
}

console.log(generatePowersOfTwo(5));
//[1, 2, 4, 8, 16]

// as the input exponent increases by 1
// output multiplies by another base 2 (or whatever base)
// eg:
// f(1) = 2^1=2
// f(2) = 2*2=4
// f(3) = 2*4=8
// so, as you see output goes up by times 2

// explain binary number system============

// each place can hold two digits, 0 or 1

// each place has a value

// eg: 01
// 0*2 + 1*1 = 1
// so, digit in a place times the value of that place

//another eg:
// 11
// 1*2 + 1*1 = 3 int

//  -    -     -    -
//  *8  *4    *2    *1
// 2^3  2^2   2^1   2^0

// this is similar to 10 based system

//   -      -
//  *10    *1
// 10^1    10^0

// any non-zero^0 = 1

//===========

// also, there is this idea of (combinations)

// each time we have limited places and limited options

// eg: 2 place value and 2 digits

// two places
// 🟥   🟥
//  2 * 2 = 4

// each places has 2 options, 2 * 2 = 4 combinations

// now, if we increase the number of places by 1
// 🟥   🟥    🟥
// 2  *  2  *  2

// as you see, increase the input/place by 1
// and output/combination, increase by *2

// and this is exponential time O(2^n)

// exercise: write a function that prints all binary numbers we can represents with 2 place values!

// return an array of those values
// values can be strings

`
00
01
10
11

// 2^0 = 1

// start with 1
// then if we pass n = 2
// 2*1 = 2

// and we stop at n

// n = 1 and n = 2

// which is exactly the two place values we want

// --     --
// *2     *1

`;

// n = is the number of place values
// or, 2^n
// cause we multi. choices in each place, to get combinations
// 2 * 2 = 4

// we use cartesian product,
// to find all combinations of binary values, up to a certain place value
// if we have 2 sets: A and B
// A = [0, 1] and B = [0, 1]
// all possible ordered pairs, where first el comes from A and second element comes from B
// [00, 01, 10, 11]

// first solution: we use two loops
/**
 * n input goes up by one, we have 2^0, 2^1 ... so this is exponential time
 * n increases the number of place values, so you keep multiplying by more *2 , and exponential goes up
 * @param {number} n - number of place value goes up by 1
 */
function findBinary(n: number): string[] {
  // zero place value, has no element
  // 0 * 2 = 0
  // if (n === 0) return [];

  // starting list, only 1 place value
  // [0, 1]
  // [00, 01, 10, 11]
  // so the last list still has numbers starting from zero, so we only keep the last one
  let current: string[] = [];

  // n is number of place value boxes, 0, 1, 2, 3, 4, ...
  for (let i = 0; i < n; i++) {
    const next = []; // next list of results

    // num 00, 01
    // 2**n / 2 => 2*2 = 4 => but we don't want to loop 4 times, cause: we are doing two options/operations inside this loop
    // so i divide by 2
    for (let j = 0; j < Math.floor(2 ** n / 2); j++) {
      let value = (current[j] ? current[j] : "") + "0";

      // two operations/ choices
      next.push(value);
      value = (current[j] ? current[j] : "") + "1";
      next.push(value);
    }

    // console.log("next--", next);
    // assign the new list
    current = next;
  }

  return current;
}

// console.log(Boolean("0"));
console.log(findBinary(0));
console.log(findBinary(1));
console.log(findBinary(2));
console.log(findBinary(3));

// how this algorithm works

// place value n goes up by 1

// if we start with [0, 1]
// and do cartesian_product with each element in previous (place) list, and this list [0, 1] , we get the next list

// go over each element
// append 0 to it's right
// append 1 to it's right
// repeat this for each element, to get the list for the next place value

// 🟥 [0, 1]
// 🟥 🟥 [00, 01, 10, 11]
// 🟥 🟥 🟥 [000, 001, 010, 011, 100, 101, 110, 111]

// you see: 00 is just 0 + 0
// and 01 is just 0 + 1
// and so on

// so, n , counts our place value
// and inner loop goes over the current list, and appends 0 and 1 to each element

// now, we do the same thing using recursion

function recursionBinary(n: number): string[] {
  if (n < 0) {
    console.log("base case");
    return [];
  }

  // for n=0, zero place value returns []
  // 0 place, means no where to put our 2 choices, 0,1
  let res = recursionBinary(n - 1);

  // for n=1, we just return two choices
  if (n === 1) {
    res = ["0", "1"];
    return res; //frame returns here
  }

  // if we have more that 0, 1 frames
  let next: string[] = [];
  res.forEach((v) => {
    const el1 = v + "0";
    const el2 = v + "1";
    next.push(el1, el2);
  });
  res = next;

  return res;
}

console.log(recursionBinary(2));
console.log(recursionBinary(3));
