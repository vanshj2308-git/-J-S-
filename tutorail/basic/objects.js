let my = Symbol("k")
a= {
    name : " vansh",
    email: "vansh@something",
    nearby: ["ishika","prince"],
    [my]: 101

}   
console.log(a.name);
console.log(a["nearby"]);
console.log((a[my]))
/// whenwver do sqaure bracket then use string
//symbol as object ;important
///freeze -> in this dont give error and also dont change anything
//Object.freeze(a);
console.log(a);
//****************FUNCTION */////////////////////
a.greeting= function() {
    console.log("hello");

}
a.greeting2= function() {
    console.log(`hello${this.name}`);

}
console.log(a.greeting());
console.log(a.greeting2());
////////////*************OBJECT LIETRAL END *///////////////
/////////////////SINGELTON//////////////////////
const v ={}//////////non sigelton
//const n =  new Object()////////singelton
v.name="vansh"
v.id=101
////////////obejct in a obejct//////
const user ={
    email: "ok",
    fullname :{
userfullname:{
    firstname : ":vansh",
    lastname:"jangid"



}
    }
}
console.log(user.fullname.userfullname.lastname);
//mergeing
obj1={
    1:"a",
    2:"b"
}

obj2={
    3:"c",
    4:"d"
}
obj3=Object.assign({},obj1,obj2)
console.log(obj3);
obj3={...obj1,...obj2}
console.log(obj3);
////////////////Object.values() AND Object.keys(name of objects) AND Object.entries
console.log(Object.entries(obj3));
