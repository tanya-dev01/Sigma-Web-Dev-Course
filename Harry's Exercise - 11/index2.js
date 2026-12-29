 let  a=6;
//  it print elelmets of array from 0 to 5 we can also do it by for loop but its also imp
//  function factorial(number){
//     let arr = Array.from(Array(number).keys())
//     console.log(arr)
//  }
//  factorial(a)
//  but i want my array start from 1
 function factorial(number){
    // add 1 in each no
    // when we do Array.from means hm array bnana chahate hain 
    // keys mtlb ye jo 0,1,2,3,4 h in keys ka use krke bnalo
    let arr = Array.from(Array(number+1).keys())
    // slice(1) means start taking elements from index 1 until the end.
    // console.log(arr.slice(1))
    // or
    // console.log(arr.slice(1,))
    //  let c= arr.slice(1,) it means ye ek array h jo 1 se lekar is no tk ja rha h
   let c= arr.slice(1,).reduce((a,b)=>{
        return a*b
    })
  return c
 }
//  by forloop
function facFor(number){
    let fact=1;
for (let index = 1; index <= number; index++) {
  fact=fact*index
    
}
return fact
}
facFor(a)
 factorial(a)
 console.log(facFor(a));
console.log(factorial(a));