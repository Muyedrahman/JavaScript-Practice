// const myFunc = (a, b,...rest) => {
//     console.log(rest);
//     console.log(a + b);
// };
// myFunc(5, 5, )

// const obj = {
//   name: "Muyed",
//   age: 22,
//   address: { city: "Dhaka" },
// };

// // Shallow copy
// const obj2 = { ...obj };

// obj2.address.city = "Chittagong";

// console.log("obj2 --->", obj2);
// console.log("obj --->", obj);


// odj
const obj = {
    name: "Muyed",

    age: 22,
};
const obj2 = { ...obj };
obj2.age = 25;

console.log("obj2 --->", obj2)
console.log("obj --->", obj)