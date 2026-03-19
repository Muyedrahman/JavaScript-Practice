const myFunc = (name = "Ak41", age = 20) => {
    console.log(`my name is ${name}. My age is ${age}`);
    return age + 5;
}
console.log(myFunc("", 22))
