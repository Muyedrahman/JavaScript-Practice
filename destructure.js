// Array destructuring
const arr = [10, 20, 30, 40, 50, 60, 70, 80, 90];
const [one, two, , , five, ...rest] = arr;
console.log(one, two, five, rest);

// Object destructuring
const person = {
  name: "Muyed",
  age: 22,
  roll: 29,
  address: {
     city: "Dhaka",
    country: "Bangladesh"},
};

const {
    name,
    age:myAge,
    address : { city, country}
} = person;

console.log(name, myAge, city, country);