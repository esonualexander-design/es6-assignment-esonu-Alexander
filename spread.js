// Array example
const original = [1, 2, 3];
const extended = [...original, 4, 5];

console.log(extended); // [1, 2, 3, 4, 5]

// Object example
const person = { name: "Esonu", age: 25 };
const updatedPerson = { ...person, country: "Nigeria" };

console.log(updatedPerson); // { name: "Esonu", age: 25, country: "Nigeria" }