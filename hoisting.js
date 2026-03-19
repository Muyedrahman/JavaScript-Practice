// Variable Hoisting
console.log(a);
var a = 10;

var a;
console.log(a);
a = 10;

// let & const Hoisting
console.log(b);  
let b = 20;

// Function Hoisting
greet();
function greet(){
    console.log("Hello");
}

let B = 20;
console.log(B)