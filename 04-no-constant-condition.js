// ESLint rule: no-constant-condition
// Conditions that are always true/false are suspicious

if (true) {
  console.log('This always runs');
}

while (true) {
  console.log('Infinite loop');
  break;
}

if (1) {
  console.log('Always true - 1 is truthy');
}

if (0) {
  console.log('Never runs - 0 is falsy');
}

if ('') {
  console.log('Never runs - empty string is falsy');
} else {
  console.log('Always runs');
}

const x = true ? 'yes' : 'no'; // Constant condition in ternary

if (false) {
  console.log('Dead code');
}
