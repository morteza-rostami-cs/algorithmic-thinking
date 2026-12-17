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
