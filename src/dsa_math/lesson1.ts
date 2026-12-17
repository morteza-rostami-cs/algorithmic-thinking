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

`
// quadratic function
// greatest power of our input variable n , is 2
// f(n) = n^2
// ===================

//also:
// with linear function,
// double the input , also doubles the output
// eg: f(n) = 2n => f(2) = 2 * 2 = 4
//now: double the input => 2*2 = 4
// plug in the doubled input
// f(4) = 2*4 = 8
// output also doubled, from 4 to 8
//===================

// for quadratic:
// double the input and you 4 times the output
// eg:
// f(n) = n^2
// f(2) = 2^2 = 4
// double the input: 2*2=4
// f(4) = 4^2 = 16

// so, output was doubled: 4 to 16, which is 4*4=16

# this is also true:
// different way of writing a quadratic
// and as you see, 2n (is linear) to power of 2 and you get quadratic
// (2n)^2 = 4n^2 
`;

// exercise:: implement a quadratic function

// implement a js func named square
// calc this: f(n) = n^2
// accept one number as an argument
// multi that number by itself
// return result

function square(n: number): number {
  return n * n;
}

console.log("=====");
console.log(square(0));
console.log(square(5));
console.log(square(-4)); // 16

// exercise: count nested loop iterations

// so, we need to look at this function, bellow, and write another function that returns the number of operations in first function, using quadratic equation equivalent

{
  console.log("====");
  /**
   * this function basically, runs n*n or n^2 times
   * so, eg: n=4 outputs: 16
   */
  function algo(n: number): number {
    let count = 0;

    // runs n times
    for (let i = 0; i < n; i++) {
      // n * n times
      for (let j = 0; j < n; j++) {
        count++;
      }
    }

    return count;
  }

  console.log(algo(0)); //0
  console.log(algo(4)); //16

  // now, the function, that counts the operations, but using math statement
  function calc(n: number): number {
    // our nested for loops, run n*n operations
    return n ** 2;
  }

  console.log(calc(0));
  console.log(calc(4));
}
