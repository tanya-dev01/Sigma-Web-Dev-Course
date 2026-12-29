// array is mutuable we can change it but strings is immutable we can not chnage it
let arr = [1,2,3,5,7];
console.log(arr);
// typeof arr make it object
console.log(arr.length,typeof arr)
console.log(arr[0]);
// here we can update array index
arr[0]=77;
console.log(arr);
// make it string
console.log(arr.toString())
// jha jha comma h vha and aa jayega
console.log(arr.join(" and "))
// remove last elemnet of arr
arr.pop();
console.log(arr)
// add 100 at end
arr.push(100);
console.log(arr)
arr.push("Tanya")
console.log(arr)
// remove first element
// ye pop ka bhai hota h
arr.shift()
console.log(arr)
// add element in start
// ye push ka bhai hota h
arr.unshift("Shubman")
console.log(arr)
delete arr[3];
console.log(arr)
// after delete elemet length will remain still same array me memory allocate ki gyi h
console.log(arr.length)
// say undefined because mene ye delte kr diya but size will remain same because memeory to allocate ki hi gyi h
console.log(arr[3])
// add two or more arrays
let arr2  = [2,3,4,5]
console.log(arr.concat(arr2))
// help in sorting of array
console.log(arr.sort())
let numbers = [1,2,3,4,5]
// means index 1 se 2 tk no ko hta do so remove 2,3
// see by ucommeting it then again commnet
// numbers.splice(1,2)
// console.log(numbers)
numbers.splice(1,3,222,333)
console.log(numbers)
let num=[23,4,55,6];
num.slice(2);
// It will not give ans Because slice() does not modify the original array. It returns a new array.
console.log(num)
// do like this
let num1 = [23, 4, 55, 6];
// means index 2 to 3 sare elemt print krdo
let ans = num1.slice(2);

console.log(ans);
// means 2 to 3 index tk sare print but it will not print last element
let ans2= num1.slice(1,3)
console.log(ans2)
// - slice() → returns a new array; original remains unchanged.
// - splice() → modifies the original array.