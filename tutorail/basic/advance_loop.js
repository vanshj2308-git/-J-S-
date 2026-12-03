/// FOR OF
const arr = [1,2,3,4,5]
for (const num of arr) {
    console.log(num);

}
//Maps
const map= new Map()
map.set('IN',"India")
map.set('FR',"France")
console.log(map);
///remove duplicacy
for ([key,value]of map) {
    console.log(key,value);

}
//for loop dont work in objects
//for objets
obj1={
    js:"javascript",
    cpp:"c++"

}
for (i in obj1) {
    console.log(i);
}
for (i in obj1) {
    console.log(obj1[i]);
}
// for in loop also works in array but dont work in map
////for each loop
const code =["java","ruby","c++"]
code.forEach(function (item) {
    console.log(item);
})
///or arrow function (item)=>{}
    code.forEach((name,index,arr)=>{
        console.log(name,index,arr);
    })
    //MOST COMMON PATTERN
    ok = [ {
        ln : "JAVA",
        lo:"J"
    },
    {
        ln : "AVA",
        lo:"J"
    },
    {
        ln : "VA",
        lo:"J"
    }

    ]
    ok.forEach((item)=>{
        console.log(item.ln);

    })

