///////syntax of function
console.log(sum1(5));
function sum1(ele) {
return ele+1
}

sum2 = function(ele) {
    return ele+2;
}
console.log(sum2(5));
/// KNOW THE DIFFRNCE IN ONE WE CAN CALL BEFORE AND IN ONE WE HAVE TO MUST CALL AFTER WARD

/// this is used in objects inside function
obj1 ={
    name:"vansh",
    fetch() {
        console.log(this.name);

    }  
}
obj1.fetch()
//// this not work in NORMAL function not even in arrow function
///////////////ARROW FUNCTIon///////////

//synttax =()=>{}
    const add =(num1,num2)=> {
        return num1+num2;
    }
    console.log(add(1,2));
    //or
    const ad =(num1,num2)=>  (num1+num2);
    