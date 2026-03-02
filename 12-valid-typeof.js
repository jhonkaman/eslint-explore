// ESLint rule: valid-typeof
// Using typeof operator with invalid type strings

// Valid typeof results:
// "undefined", "object", "boolean", "number", "string", "function", "symbol", "bigint"

// Invalid comparisons
if (typeof x === 'strnig') { // Typo - should be 'string'
  console.log('x is a string');
}

if (typeof count === 'integer') { // Invalid - should be 'number'
  console.log('count is an integer');
}

if (typeof value === 'null') { // Invalid - typeof never returns 'null'
  console.log('value is null');
}

if (typeof flag === 'bool') { // Invalid - should be 'boolean'
  console.log('flag is a bool');
}

const type = typeof data;
if (type === 'array') { // Invalid - typeof returns 'object' for arrays
  console.log('data is an array');
}

if (typeof x === 'double') { // Invalid - should be 'number'
  console.log('x is a double');
}

if (typeof callback !== 'func') { // Invalid - should be 'function'
  console.log('callback is not a function');
}

// Valid comparisons (these are fine)
if (typeof name === 'string') {
  console.log('name is a string');
}

if (typeof age === 'number') {
  console.log('age is a number');
}

if (typeof isActive === 'boolean') {
  console.log('isActive is a boolean');
}

if (typeof obj === 'object') {
  console.log('obj is an object');
}
