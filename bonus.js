// Example 1:

// function createCounter(init) {
//   let value = init;

//   const counter = {};

//   counter.increment = function () {
//     value++;
//     return value;
//   };

//   counter.decrement = function () {
//     value--;
//     return value;
//   };

//   counter.reset = function () {
//     value = init;
//     return value;
//   };

//   return counter;
// }

// const counter = createCounter(5);
// console.log(counter.increment());
// console.log(counter.reset());
// console.log(counter.decrement());
// ///////////////////////////////
// Example 2:

// function createCounter(init) {
//   let current = init;

//   return {
//     increment() {
//       return ++current;
//     },
//     decrement() {
//       return --current;
//     },
//     reset() {
//       current = init;
//       return current;
//     }
//   };
// }

// const counter = createCounter(0);

// console.log(counter.increment());
// console.log(counter.increment());
// console.log(counter.decrement());
// console.log(counter.reset());
// console.log(counter.reset());
