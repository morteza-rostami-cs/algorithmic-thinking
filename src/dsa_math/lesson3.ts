// comparing growth rates

// linear

// as input doubles => output doubles

// usually: one loop, that runs n times

// n=10, output: 10 operations

// n=100, output: 100 operations

// basically: if you have 100 elements in your array, you have to loop 100 times to visit every single elements.

// ====================
// quadratic

// outer loop runs n times
// for each outer loop, inner loop also runs n times
// n * n = n^2

// eg: n=5
// 5 * 5 = 25 times
// so, for each i, iteration => j also runs 5 times

// 1 loop => 5 loop
// 3 loops => each 3 inner loop => 3 * 3 = 9

// ====================
// exponential

// as you are looping the outer loop => inner loop doubles, with each outer loop

// so: it is more like
// [] * 2 => 2*1=2
// [0,1] * 2 => 2*2=4
// [00, 01, 10, 11] * 2 => 2*4=8

// so, if the above list is the list that we need to loop, with our inner loop => it doubles by each outer loop

// or thinking in terms of recursion:
// with each frame deeper, => number of branches increases by times 2

// 1 => 2 => 4 => 8

// ====================
// ====================

//write a js function that given an n, returns a string , representing the out put of linear, quadratic, exponential functions

function expo(n: number): number {
  if (n === 0) return 1;

  return expo(n - 1) + expo(n - 1);
}

function printGrowth(n: number): string {
  const linear = n;
  const quadratic = n * n;
  const exponential = expo(n);

  return `n: ${n} | linear: ${linear} | quadratic: ${quadratic} | exponential: ${exponential}`;
}

console.log(printGrowth(4));
console.log(printGrowth(10));

// count iterations, when time is linear
function linear(n: number): number {
  let count = 0;

  while (count < n) {
    count++;
  }
  return count;
}

console.log(linear(10)); //10

// count iterations, when time is quadratic
/*
3*3
🟥🟥🟥
🟥🟥🟥
🟥🟥🟥
*/
function quadratic(n: number): number {
  let count = 0;
  // 1 row => n cols
  for (let i = 0; i < n; i++) {
    // i=0 and j=0, j=1, j=2
    for (let j = 0; j < n; j++) {
      count++;
    }
  }
  return count;
}
console.log(quadratic(10));

console.log(expo(10));
