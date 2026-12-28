console.log("This is string tutorial");
// strings are  immutable means if we made a string and it add in memory so we cant do anythings we can make another string but we can't change that string

let a ="Tanya";
console.log(a);
// here i can access characters of string
console.log(a[0]);
console.log(a[1]);
console.log(a[2]);
console.log(a[3]);
console.log(a[4]);
// it show undefned before here its only tilll index 4
console.log(a[5]);
console.log(a.length)

let name  ="Tanya";
let crush = "Shubman"
// both line print same output
console.log("Her name is " + name + " and her crush name is " + crush);
// This is "Template Literls made for making our developers lide easy"
console.log( `her name is ${name} and her crush name is ${crush}`)

let b="Mohini";
console.log(b.toUpperCase())
console.log(b.toLowerCase())
console.log(b.slice(1,4));
// means ye 1 se lekar end tk sare characters de dega
console.log(b.slice(1));
console.log(b.replace("hi" , "45"));
console.log(b.concat(a));
// we can also use "+" to concat strings
console.log(b.concat(a, "Shubman"));
console.log(b.concat(a, " Shubman"," Gill"," Abhishek Sharma"));