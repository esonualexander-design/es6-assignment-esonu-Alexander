let score = 10;
const username = "Esonu";
var level = "Beginner";

score = 15;       // ✅ allowed
// username = "John"; ❌ Error: const can't be reassigned

console.log(score);     // 15
console.log(username);  // Esonu
console.log(level);     // Beginner