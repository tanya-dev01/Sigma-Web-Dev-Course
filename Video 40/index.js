// Functions in js
// console.log("Hey Tanya you are nice!")
// console.log("Hey Tanya you are good!")
// console.log("Hey Tanya you love Shubman Gill!")
// console.log("Hey Tanya you are brave!")
// now if i want to change it like in place of Tanya i want to write Harry so i have to change it many times if it have 400 lines i have to chang it that no of times so instead when use functions
// we use function key to use functions in javascript
// here nice is name of function
function nice(name){
    console.log("Hey " + name + " You are brave");
    console.log("Hey "+ name+ " you are nice!")
console.log("Hey " + name+ " you are good!")
console.log("Hey " + name+ " you love Shubman Gill!")

}
nice("Tanya");
nice("shivam");

// another example of function which is sum
function sum(a,b) {
    // console.log(a+b);
    // we use return for value i put sum in result name variable
return a+b;
}
// sum(1,2);
result=sum(1,2);
console.log("The sum of these numbers is :", result);
// arrow function
const func1 = (p)=>{
  console.log("I m a arrow function", p);  
}
func1(34);
func1(77);
func1(18);
func1(45);