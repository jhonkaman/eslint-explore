// ESLint rule: no-obj-calls
// Calling global object constructors that shouldn't be called as functions

// Math should not be called as a function
const result1 = Math(); // Error: Math is not a function

// JSON should not be called as a function
const result2 = JSON(); // Error: JSON is not a function

// Reflect should not be called as a function
const result3 = Reflect(); // Error: Reflect is not a function

// Atomics should not be called as a function
const result4 = Atomics(); // Error: Atomics is not a function

// These are objects, not constructors - use their methods instead:
const mathResult = Math.sqrt(16); // Correct - calling method
const jsonResult = JSON.parse('{}'); // Correct - calling method
const reflected = Reflect.get({}, 'key'); // Correct - calling method
const atomic = Atomics.load(new Int32Array([1, 2]), 0); // Correct - calling method

try {
  // This is wrong
  Reflect();
} catch (e) {
  console.log('Reflect is not callable');
}
