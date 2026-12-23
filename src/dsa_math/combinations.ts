// more on combinations

// factorial
function factorial(n: number): number {
  // 0! =1
  let result = 1;

  // 1*2*3* n (stop at n+1)
  for (let i = 1; i <= n; i++) {
    result = result * i;
  }

  return result;
}

// combination formula
function combinations(
  n: number, // total elements
  r: number, // number of places, taken r at a time
): number {
  // we cut off both, places we do not have and
  // the duplicates, eg: a,b and b,a
  // p(n, r) = n! / r! * (n-r)!
  const numerator = factorial(n);
  const denominator = factorial(r) * factorial(n - r);

  return numerator / denominator;
}

// console.log(combinations(5, 3));//10

// use recursion to navigate a tree

// find all permutations for {a, b}
// 2! = 2 * 1 = 2

// find all combinations for {a, b}
// 2! / 2! * 1! = 1
