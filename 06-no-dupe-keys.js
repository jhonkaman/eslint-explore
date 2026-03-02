// ESLint rule: no-dupe-keys
// Duplicate keys in object literals

const obj1 = {
  name: 'John',
  age: 30,
  name: 'Jane' // Duplicate 'name' key
};

const obj2 = {
  id: 1,
  value: 'test',
  id: 2 // Duplicate 'id' key - overwrites the first one
};

const obj3 = {
  key: 'first',
  other: 'value',
  key: 'last' // Duplicate 'key' - last value wins
};

// In computed properties
const obj4 = {
  ['prop']: 'first',
  ['prop']: 'second' // Duplicate computed property
};

const duplicate = 'field';
const obj5 = {
  [duplicate]: 1,
  [duplicate]: 2 // Duplicate computed property with same result
};
