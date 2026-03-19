let name = "muyed"
let age = 29;


let person = {
    name,
    age,
    roll: 29,
    getInfo() {
        // console.log(`My name is ${person.name}`)
    },

};
// console.log(person)
person.getInfo();


//Object property access by-- Dot notation, Bracket notation, Destructuring
// Dot notation
console.log(person.name)


// Bracket notation
const test = "name";
// console.log(person[test]);

// Kes 
const keys = Object.keys(person);
// console.log(keys)


//values 
const values = Object.values(person);
// console.log(values);

// Seal, freeze and delete **********
const object2 = {
    country: "Bangladesh",
    color: "Green" ,
};
// Delete
// delete object2.color;
// console.log(object2);

//  freeze

Object.freeze(object2);
delete object2.color;
object2.country = "Uganda";
object2.color = "Uganda";
console.log(object2);