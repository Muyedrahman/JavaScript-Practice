// primitive and non-primitive DATA Type
// Primitive example
let age = 18;
let age2 = age;
age2 = 30;
// console.log("age2---->",age2 , "age---->", age);

// Non-primitive or Referential
const obj = {
    a: 10,
    b: 20,
};

// const obj2 = obj;
 const obj2 = {...obj};
obj2.a = 50;

console.log("obj2-->", obj2)
console.log("obj-->", obj);
