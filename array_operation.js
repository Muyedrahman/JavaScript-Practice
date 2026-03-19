const arr = [12, 11, 7, 10, 20, 30, 40, 50, 60, 70];

// For Off
for (const item of arr){
    // console.log(item);
}

// Foreach - just loop iterate
// arr.forEach((item) => console.log(item));


// Map Method - Update element of an array
const updatedArr = arr.map((item) => item + 5);
console.log(updatedArr);

// Filter method - Filter multiple elements
const adultStudents = arr.filter((item) => item >= 18);
console.log(adultStudents);

// Find method a single element 
const findThirty = arr.find((item) => item == 20);
console.log(findThirty);

// foreach - just Loop iterate


// Reduce
const summation = arr.reduce((accumulator, current) => {
return accumulator + current;
}, 0 );
console.log(summation);
