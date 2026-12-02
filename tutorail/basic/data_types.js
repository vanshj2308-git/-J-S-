//primitive
//7 types
// string,number,null,boolean,undefined,Symbol,BigINt


//non-primitve
//arrays,object,functions


//dynamically types language
// stack(primitve), non primitve -> heap memory
  
userone ={
    email: "vansh"
}
usertwo = userone
usertwo.email = "ishika"
console.log(userone.email)
//heap meomry directly change not the copy
