// ESLint Rule: no-unused-vars
// This rule disallows unused variables

const unusedVar = "hello"; // ❌ This variable is declared but never used

const usedVar = "world"; // ✅ This variable is declared and used
console.log(usedVar);

function example() {
  const name = "John"; // ❌ This parameter is not used
  const age = 30; // ✅ This variable is used
  return age;
}
