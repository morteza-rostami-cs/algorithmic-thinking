// understanding square roots

// square_root(4)
// we are saying: what number, raised to power of 2 => gives 4
// 2*2 = 4 , so: 2

// another example:
// 5^2 = 5*5 = 25
// square_root(25) = 5

// squaring and square root => are opposite operations
// meaning: they undo each other

// squaring: 2*2*2 = 8
// basically: putting smaller parts together, to get the bigger part

// square root: sqrt(8) = 2
// we go from the bigger part to ask, what smaller part, made the bigger part

// √ This is the square root symbol
// Calculate √x

// prefect squares
// take square root, and you get an whole number
// sqrt(25) = 5

// square and square root, relation
// take square root of any square, and they cancel out
// √(n²) = n

// if not perfect square
// it is a decimal
// for eg: sqrt(20) = 4.472
// something between sqrt(16) and sqrt(25)
// so, between 4 and 5

// integer square root => a number that is either equal or less than what we put inside sqrt(x)
// basically, either perfect square or floor it
// sqrt(20) = 4.4

// our input is 20, and
// so, 4*4 = 16 < 20
// as long as it is less than 20 or equal , we have found the (integer square root)

// find, the integer square root of n
// time: O(sqrt(n))
// for eg: sqrt(4) = 2
// and this function, needs to do 1*1=1 and 2*2=4 , to find square_root of 4 = 2
// so, it loops 2 times, and sqrt(4) is also equal 2
function integerSqrt(n: number): number {
  // eg: 20
  // x*x = 20

  let value = 0;
  //   let res = 0;
  //   let cache = null;

  while (true) {
    // cache the previous square root result
    //  so, if res = 25 => we can still return the old value 4*4=16
    //  cache = res;

    // new value,
    const res = value * value;

    if (res === n) return value;
    // return previous value, if we passed target n
    // it goes passed target, our sqrt(target) is not a perfect square
    if (res > n) return value - 1;

    value++;
  }
}
// console.log(integerSqrt(0)); //0

// console.log(integerSqrt(4)); //2
// console.log(integerSqrt(20)); // 4
// console.log(integerSqrt(25)); // 5

// using binary search to find, integer square root
{
  function midpoint(from: number, to: number): number {
    const mid = (to - from) / 2 + from;
    return Math.floor(mid);
  }

  // time: O(log n)
  function integerSqrt(n: number): number {
    // target = n, eg: sqrt(20)
    // pointer, set at center, pointer = n / 2
    // if center < target => move right
    // if center > target => move left half

    // let center = n / 2

    // sqrt(0) = 0
    if (n === 0) return 0;

    // start index
    let l = 0;
    // last index
    let r = n - 1;

    let center = midpoint(l, r);

    let count = 0;
    // as long as left < right
    while (true) {
      // when left passes right
      if (l > r) break;

      if (count > 100) break;
      count++;

      // it's not arr[n]
      // it is n*n = n^2, so, square values
      // each center, should give us a square value
      // then, we see if square value matches n=20 or something

      const square = center * center;

      // find target,
      // return center = 4 or 5 , that would be the base that gave us 20
      // which is basically the answer to square_root, it asks, what base to square, to get 20 or close to it, without passing it

      // this one finds prefect squares only!!
      if (square === n) return center;

      if (square > n) {
        r = center - 1; // moves left
      } else if (square < n) {
        l = center + 1;
      }

      // calc new mid point, after moving pointers
      center = midpoint(l, r);
    }

    //non prefect square s
    // for example: 5*5=25 and 25 > 20
    // so, it goes lower, 4*4=16 and 16 < 20
    // when left passes right and we stop, center = 4 , so we get the right answer
    return center;
  }

  console.log(integerSqrt(0));
  console.log(integerSqrt(2));
  console.log(integerSqrt(20));
  console.log(integerSqrt(25));
}

{
  /**
   * find midpoint
   *  going from a to b, find midpoint
   * (a + b) / 2
   *=========
   *=========
   * also, we can look at it this way,
   * from + (to - from) / 2
   * get the distance from 2 to 4, 4-2=2 / 2 = 1 + 2 = 3
   * 3 is midpoint of 2 to 4
   * 0----1----2----3----4
   */
  function midpoint(from: number, to: number): number {
    // distance from ,from to to + distance from zero to from
    const mid = (to - from) / 2 + from;
    // round down, cause we want indexes, 0, 1, 2,...
    return Math.floor(mid);
  }

  // binary search only works on sorted list
  const arr = [1, 4, 6, 8, 23];
  const target = 4;

  function binarySearch(arr: number[], target: number): number | null {
    if (arr.length === 0) return null;

    let l = 0;
    let r = arr.length - 1;

    //find first mid point, between left and right
    let center = midpoint(l, r);

    while (true) {
      if (arr[center] === target) return center; // return index

      // break, when left passes right
      // it happens when we do, center - 1 and so on
      if (l > r) break;

      if (arr[center] > target) {
        // 0 1 2 3 4
        // -1 :: cause, we already searched the old center
        r = center - 1; // move left
      } else if (arr[center] < target) {
        l = center + 1; // move right
      }

      // set the new midpoint
      center = midpoint(l, r);
    }

    return null;
  }

  // console.log(binarySearch(arr, target)); //1
  // console.log(binarySearch(arr, 33)); //null
  // console.log(binarySearch(arr, 23)); //4
}
