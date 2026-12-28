// Create a faulty calculator using javascript

// this faulty calculator does following:
// 1. it takes two numbers as input from the user
// 2. it performs wrong operations as follows
// + ---> -
// * ---> +
// - ---> /
// / ---> **
// it performs wrong operations 10% of the times

// This is mine also Harry
console.log("script is running");
let random = Math.random();
let a = prompt("Enter first number");
let c = prompt("Enter operation");
let b = prompt("Enter second number");
// i took it as key value pairs
let obj = {
  "+": "-",
  "*": "+",
  "-": "/",
  "/": "**",
}
if (random > 0.1) {
  // perform correct calculation
  // here we are using eval which is used to do this kind of operations
  // here ${a} ${c} ${b} this a is like any no lets say 2 c is doing operation and b is also nay no lets say 3 which if c is lets say + so 3+2 give wrong which become 3-2 which is 1
  alert(`The result is ${eval(`${a} ${c} ${b}`)}`);
} else {
  // perform wrong calculation
  // means agr hme glt krna h to hm obj ko iske hisab se change kr denge
  // means plus h to minus as all sign chnages
  c = obj[c];
  alert(`The result is ${eval(`${a} ${c} ${b}`)}`);
}
