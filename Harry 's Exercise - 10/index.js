// create a business name generator by combining list of adjectives and shop name and another word
// Adjectives List:
// Crazy
// Amazing
// Fire

// Shop Name:
// Engine
// Food
// garments

// Another word
// Bros
// Limited
// hub

let random = Math.random()
// means mera business name first second or third se milkar bna hua h
let first, second, third;
// 1,0.33,0.66,1
// this is if i devide any no by 1/3 it will be in three parts from 0 to 1 is these
// lets generate the first word
if(random<0.33){
    first = "Crazy"
}
// menas if ye no h to first ko update krdo amazing se
else if(random<0.66 && random>=0.33){
    first = "Amazing";
}
else{
    first ="Fire";
}
// lets generate the second word
if(random<0.33){
    second = "Engine"
}
// menas if ye no h to first ko update krdo amazing se
else if(random<0.66 && random>=0.33){
    second = "Food";
}
else{
    second ="Garments";
}
// lets generate the third word
if(random<0.33){
    third = "Bros"
}
// menas if ye no h to first ko update krdo amazing se
else if(random<0.66 && random>=0.33){
    third = "Limited";
}
else{
    third ="Hub";
}
console.log(`${first} ${second} ${third}`)