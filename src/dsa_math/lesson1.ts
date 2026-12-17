// some math to get ready for dsa and big O

// exercise 0

// write a js function called double
// accept one number as an argument
// multi it by 2
// return the result

function double(x: number): number {
  return 2 * x;
}

console.log(double(2)); //4
console.log(double(-3)); //-6
console.log(double(0)); //0

// exercise 1

// write a js function with this math function
// f(n) = 3n + 2
// write a func named calculate
// accept one number n
// calculate math function
// return result

function calculate(n: number): number {
  return 3 * n + 2;
}

console.log(calculate(0)); //2
console.log(calculate(2)); //8
console.log(calculate(10)); //32

console.log("=====");
{
  // exercise 2

  // write a js function named calculate that evaluates
  // f(n) = 4n + 3
  // accept one number
  // multi by 4
  // add 3
  // return result
  function calculate(n: number): number {
    return 4 * n + 3;
  }

  console.log(calculate(0));
  console.log(calculate(5));
  console.log(calculate(-2));
}

{
  // exercise 3: count loop operations

  // a js function named countOperations

  function algo(n: number): number {
    let operations = 0;

    // one operation before the loop
    operations++;

    for (let i = 0; i < n; i++) {
      // 3 operations per loop/iteration
      operations++;
      operations++;
      operations++;
    }

    // one more operation outside of loop
    operations++;

    return operations;
  }

  // now, we write a linear equation, that describes the number of operations in above function
  /**
   * @param {number} n - number of iterations
   */
  function countOperations(n: number): number {
    // 3 operations per 1 loop
    // 2 operations outside of loop
    return 3 * n + 2;
  }

  console.log(algo(5)); // 17
  console.log(countOperations(5)); //17
}
