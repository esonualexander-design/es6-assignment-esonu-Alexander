// Object destructuring
const user = { name: "Esonu", age: 25, country: "Nigeria" };
const { name, age } = user;

console.log(name); // Esonu
console.log(age);  // 25

// Array destructuring
const fruits = ["apple", "banana", "mango"];
const [firstFruit, secondFruit] = fruits;

console.log(firstFruit);  // apple
console.log(secondFruit); // banana