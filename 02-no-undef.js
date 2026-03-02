// ESLint Rule: no-undef
// This rule disallows references to undefined variables

console.log(nonExistentVariable); // ❌ This variable is not defined anywhere

const definedVariable = "I exist"; // ✅ This variable is properly defined
console.log(definedVariable);

function greet(name) {
  return `Hello, ${name}`; // ✅ 'name' is defined as a function parameter
}

console.log(greet("World"));

// Undefined function call
someFunction(); // ❌ This function is not defined
