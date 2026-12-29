// write a program to calcluate factorial of a no using reduce and using for loop
// using for loops
// this is mine
let n=6;
let pro=1;
for (let index = 1; index <=n; index++) {
    pro =pro* index;
    
}
console.log(pro);

// by reduce method
let array = [1,2,3,4,5,6]
let prod = (prev,curr) => {
return prev*curr;
    
}
console.log(array.reduce(prod))
