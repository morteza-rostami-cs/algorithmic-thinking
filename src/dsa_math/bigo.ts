// intro to Big O notation

// big o
// how an algo's amount of work / operations grows =>as it's input approaches very large values?

// constant time O(1)

function getFirstElement(arr: number[]): number {
  // one single operation
  // cause: we are not looping anything, just use index, to grab data
  return arr[0];
}

// if i increase the input to 1 million => output is still 1
console.log(getFirstElement([1, 2, 3]));

// ===============
// linear time

function printElements(arr: number[]): void {
  for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
  }
}

// input is proportional to output
// 100 increase in input => 100 increase in output
printElements([1, 2, 3, 4]);
console.log("===");

// ===============
// quadratic

function printAllPairs(array: number[]) {
  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < array.length; j++) {
      console.log(array[i], array[j]);
    }
  }
}

// ===============
// why do we ignore constants?

// T(n) = 3n + 5

// 3 operation per input n => inside loop

// also, 5 more operations, => outside loop

// we ignore + 5
// cause: as n gets larger, n = 1000

// 3*100 + 5 = 3005
// +5 => does not change the growth function (linear)

// from BigO perspective => even, 7*n , times 7 also ca be dropped!
// cause: whether n or 7n => overall function is still O(n) linear

// ===============

// two separate loops, have complexity of => n + n = 2n
// but the time is still: o(n) linear

// ===============

`
# consecutive loops, => add their operations
// n + n = 2n => drop the constant 2, and o(n)
for () {}

for () {}

# nested loops => multi. their iterations, when each loop runs n times
// n^2 => n*n
for () {
   for () {}
}
`;

// what is time of this function

// n + n + n^2 = n^2 + 2n
// drop the smaller growth effect function, 2n
// and, we get => O(n^2)

/**
 * return count the total number of operations
 * @param {number} n
 * @returns {number}
 */
function countThese(n: number): number {
  let count = 0;
  // o(n)
  for (let i = 0; i < n; i++) {
    count++;
  }

  // o(n^2)
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      count++;
    }
  }

  // o(n)
  for (let i = 0; i < n; i++) {
    count++;
  }

  return count;
}

console.log(countThese(2)); //8
console.log(countThese(5)); //35

// ===============

// write a js function
// containing 3 consecutive loops
// first loop runs n times
// second loop runs 2 * n times
// third loop runs 3 * n times

// count all iterations
// return total operations

// n + 2n + 3n = 5n
// o(n) , linear
function countThem(n: number): number {
  let count = 0;
  // runs n times
  for (let i = 0; i < n; i++) {
    count++;
  }

  // runs 2 * n times
  for (let i = 0; i < n; i++) {
    // two operations, inside 1 loop
    count++;
    count++;
  }

  // runs 3 * n times
  for (let i = 0; i < n; i++) {
    // 3 operations, inside 1 loop
    count++;
    count++;
    count++;
  }
  return count;
}

console.log(countThem(2)); // 12
console.log(countThem(10)); // 60

// ===============
// ===============
// ===============
// ===============
// ===============
// ===============
// ===============
// ===============
// ===============
// ===============
