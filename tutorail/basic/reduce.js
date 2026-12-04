const arr = [1,2,3,54,5]
let total =arr.reduce(function (acc,curr) {
    return acc+curr;
},0)
console.log(total);
//in arow function ((acc,curr)=> acc+curr,0)


