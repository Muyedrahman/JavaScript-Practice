// Scope -> gondi ba si-mana

// 3 types of scope  -> 1. Global scope, 2. Block scope, 3. Function or local Scope

// Global scope
let test = "test";
if(test){
    console.log(test);
}

// 2. Block scope
// var not main maintains block scope

{
    test2 = "test2";
    test22 = "test22";
}
console.log(test2);
console.log(test22);

// 3. Function or local Scope
const myFunc = () => {
    var test33 = "test 33";

    let test44 = "test 44";

    const test444 = "test 44";


    test555 = "test555"
}