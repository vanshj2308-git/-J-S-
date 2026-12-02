const arr =[1,2,3,4]
arr.unshift(6)

console.log(arr);
//unshift add the value in front and shift() remove from back 
//push and pop alos exists
//arr.includes() -> true and false
//arr.indexof(value) -> if not found return -1
//.join()-> into string 

// SLICE and SPLICE
//slice -> creat a new array copy (start , end) and exculde end
//splice -> in orginal array and delete after end index or delet how many number
console.log(arr.slice(0,4))
console.log(arr.splice(0,4))
console.log(arr)
//.concat(arr name ) merge two array and it return new array
// if normally push one array into another it just create array into array


//spread
const a1 = [1,2,3]
const a2= [4,5,6]
const a3 = [...a1,...a2]
console.log(a3);
// .flat(dept or number of array to concate) if multiple array into array concate into one


///////////////////MORE FUNCTIONS/////////////
//// convert any thing into array and 
// another function is isArray(" name of array") return true or false
console.log(Array.from("vansh"));
/// .from consvert string into array
//.of covert array elemnts in array
let a =100
let b =200
a4=Array.of(a,b)
console.log(a4)
