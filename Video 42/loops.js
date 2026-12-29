let a = [1,3,5,6,88]
for (let index = 0; index < a.length; index++) {
    const element = a[index];
    console.log(element)
}
// forEach
// a.forEach(e=>{

// })
a.forEach((value, index, arr)=>{
    // 1 0 [ 1, 3, 5, 6, 88 ] as u see for first index value is 1 index is 0 and array is u watching it print these for all like loop
   console.log(value,index,arr) 
})
// forin : this is used in context of object
let obj ={
    a:1,
    b:2,
    c:3
}
for (const key in obj) {
    if (!Object.hasOwn(obj, key)) continue;
    
    const element = obj[key];
    // print 1,2,3
    console.log(element)
    console.log(key,element)
    
    
}
// forof loop
// print all array element
for (const iterator of a) {
  console.log(iterator)
}
