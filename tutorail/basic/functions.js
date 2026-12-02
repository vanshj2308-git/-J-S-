function ok() {
    console.log("hello");
}
ok()
/// also give deafult value in function like ok(username = " vansh")
function shoppingcart(...num1) {
    return num1;

}
console.log(shoppingcart(10,20,30));
const user= {
name : "ishika",
age : 19
}
function userdetail(anyobject) {
    console.log(`name is ${anyobject.name}`);
}
userdetail(user)


