// mfr is map filter reduce
//  IMPORTANT
// map() :create a new arrray by performing some operation on each array element
// map() does the same work as your for loop, but in a shorter way.
// Remember: map() returns a new array and does not change the original array.
// see  by uncommnetinhg these lines 7,8,9,10,12,13,14
let arr = [1,13,5,7,11];
// let newArr= []
// for (let index = 0; index < arr.length; index++) {
//     const element = arr[index];
    // square of element
    // newArr.push(element**2)
// }
// console.log(newArr)
// loop upper itni mehnat krne ke jagah hm map ka use krke simple kr slte h look down
// means arr ko map krdo
let newArr = arr.map((e)=>{
    return e**2;
})
// or we can add index,arr to it also
// let newArr = arr.map((e,index,arr)=>{
//     return e**2;
// })
// console.log(newArr);

// filter:
// In JavaScript, filter() is used to create a new array containing only the elements that satisfy a condition.
const greaterThanSeven = (e) => {
    if (e > 7) {
        return true;
    }
    return false;
};

let newArr1 = arr.filter(greaterThanSeven);
// print elemnet which is greatre than 7 which is 13,11
console.log(newArr1);
// You can also write your function in one line:
// const greaterThanSeven = (e) => e > 7;
// REDUCE

// In JavaScript, reduce() is used to reduce an array to a single value
let arr2=[1,2,3,4,5,6]
const reduc = (a,b)=>{
    return a*b;
}
// reduce() keeps multiplying until all elements are processed.
console.log(arr2.reduce(reduc))
// not run
// Array.from("Tanya");
// console.log(Array)
// Here, Array.from("Tanya") creates a new array, but you haven't stored it.

// Correct code:
// now run
// it convert aaray into string
let array = Array.from("Tanya");
console.log(array);