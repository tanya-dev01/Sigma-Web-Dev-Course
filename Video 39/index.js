// Loops in javascript
// because to write same things thousands of time i can't write console.logg line thusands times thats why we use loops to avoid repettion

console.log("I m a tutorial on loops.");
let a=1;
// console.log(a);
// console.log(a+1);
// console.log(a+2);
// Basic "for loop"
for (let i = 0; i < 100; i++) {
  console.log(a+i);
    
}
// "forin loop"
// it use for key object
let obj ={
    name:"Tanya",
    role:"Programmer",
    company:"Google"
}
for (const key in obj) {
  
    
    const element = obj[key];
    // it will print it as name is key and value is Tanya.
    // name Tanya
// role Programmer
// company Google
    console.log(key,element);
}
// forof loop
// it uses for iterable data structure like arrays strings
for (const char of "Tanya") {
    console.log(char);
    
}
// while loop
let x=1;
while(x<6){
    console.log(x);
    x++;
}