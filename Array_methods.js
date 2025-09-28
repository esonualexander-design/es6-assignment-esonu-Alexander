const numbers = [1, 2, 3, 4, 5];

// map: double each number
const doubled = numbers.map(num => num * 2);

// filter: keep even numbers
const evens = numbers.filter(num => num % 2 === 0);

// reduce: sum all numbers
const total = numbers.reduce((acc, curr) => acc + curr, 0);

console.log(doubled); // [2, 4, 6, 8, 10]
console.log(evens);   // [2, 4]
console.log(total);   // 15