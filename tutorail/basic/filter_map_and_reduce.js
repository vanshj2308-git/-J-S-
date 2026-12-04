/// TO USE FOR EACH LOOP WITH CONDITIION S
const arr = [1,2,3,4,56]
 let ans =arr.filter((item)=> item>=4

)
console.log(ans);
///USE RETURN KEYWORD IN FOR EACH LOOP MUST
const arr2 = [1,2,3,4,5,6]
let ans2=arr2.filter((item)=>{
    return item>4
})
console.log(ans2);
/// TO SE CONDITION IN FOR EACH LOOP USE IF INSIDE FUNCTION

////////MAP\\\\\\\\\\\\\
const arr3=[1,2,3,4,5,6,7,8,9]
let an3=arr3.map((item)=> item+10);
///////map return the value by itself but filter dont return values/////////////\
//////////////CHAINING
let sol=arr3.map((item)=>item*10)
.map((item)=>item+1)
console.log(sol);
////////////REDUCE/////////////////
