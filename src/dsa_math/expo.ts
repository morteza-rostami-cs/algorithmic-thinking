// understanding exponents

// exponent is repeated multiplication, by the same base

// 2^2 = 2*2 = 4

// 2^n
// as n goes up by 1, you times by another *2
// as n goes down by 1, you times by another /2

// non-zero^0 = 1
// any^1 = any

/**
 * custom exponent calculation
 */
function power({ base, exponent }: { base: number; exponent: number }): number {
  // base^0=1
  // so, start by multiplying base * 1
  let result = 1;

  // power of 2, means: base*base
  // exponent determines or number of iterations
  for (let i = 0; i < exponent; i++) {
    // 1 * 2=2, 2*2=4, 4*2=8
    result = result * base;
  }

  return result;
}

console.log(
  power({
    base: 2,
    exponent: 4,
  }),
);
console.log(
  power({
    base: 3,
    exponent: 3,
  }),
);
console.log(
  power({
    base: 5,
    exponent: 2,
  }),
);

// exponent rules

//===================
// 2^3 * 2^2

// bases the same and multi.

// write a base, add exponents
// 2^3+2 = 2^5 = 32

// same things as: 8 * 4 = 32

//===================
// 3^4 / 3^2
// bases the same and division

// write a base and subtract expos
// 3^4-2 = 3^2

//===================
// a power raised to another power
//(2^3)^2

// multi. power outside with powers inside

// we could say: 8^2 = 64

// or: 2^3*2
// which is: 2^6 = 64

// so, we keep base, multi. the outside and inside expos.

//===================
// zero exponents:

`
# each time exponent goes down by 1 => we divide our result by 2

2^3 = 8 /2
2^2 = 4 /2
2^1 = 2 /2
2^0 = 1

# any non-zero value, to power of zero => is 1
so, a^0 = 1

#eg:

2^5 / 2^5 = 2^(5-5) = 2^0 = 1

`;

`
# negative exponents:

// each time expo. decreases by 1 => divide by 2
// if continue passed dividing 1 by 2, 1/2 = 0.5
// result gets fractional!!

2^1 = 2 divide by 2
2^0 = 1 divide by 2
2^-1 = 1/2 div by 2
2^-2 = 1/2 / 2 = 1/4 or 0.25

//rule: negative exponent means: reciprocal of the positive power
//basically: in x^-2
// we can move -2 to denominator and make it positive
// in general, we can move -expo , to top or bottom of the fraction and change the sign

2^-2 = 1 / 2^2 = 1/4 or 0.25
2^-3 = 1 / 2^3 = 1/8

// so, negative exponent, has nothing to do with -negative int
// it had more to do with the fact that, as expo. goes down by 1, we divide by 2, and this gives us a smaller fraction of 1 as we go

`;

//===================
// an expo. applied to a product

// (2 * 3)^2

// (2*3) * (2*3)

//or, rule: an expo. applied to a product, applies to each factor

// (2*3)^2 = 2^2 * 3^2

// we also distribute the outer expo. to top and bottom of division

// (2/3)^2 = 2^2 / 3^2

//===================

// exponent
function poww(base: number, exponent: number): number {
  // 0^any
  if (base === 0) return 0;

  if (base < 0) throw new Error("base can not be negative");

  // base^0 = 1
  let result = 1;

  // if, exponent = 0, this loop should not run and we should return 1
  for (let i = 0; i < exponent; i++) {
    result = result * base;
  }

  return result;
}
console.log("pp=======");
console.log(poww(4, 2)); //16
// console.log(poww(-1, 2));
console.log(poww(0, 2)); //0
console.log(poww(2, 0)); //1

// exercise:
// calc negative powers
// function receives a nonzero base
// and a nonzero, int exponent
// returns reciprocal of that power

function negativePower(base: number, expo: number): number | undefined {
  // 0^-2 => moving zero to bottom of fraction creates undefined
  if (base === 0) return undefined;

  //we are doing negative expos, 0 can not be negative
  if (expo === 0) return undefined;

  if (!Number.isInteger(expo)) throw new Error("expo must be an int");

  // we can start with 1
  // and keep dividing by 2,
  // we can calculate the expo. result by multiplying, then get its reciprocal
  let result = 1;

  for (let i = 0; i < expo; i++) {
    result = result * base;
  }

  // return the reciprocal of result
  // 1 / x
  return 1 / result;
}

// 2^-1
console.log(negativePower(2, 1)); //0.5
console.log(negativePower(5, 2)); //0.04
console.log(negativePower(10, 3)); // 0.001

//===================
//===================
//===================
//===================
//===================
//===================
