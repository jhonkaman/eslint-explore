// ESLint rule: no-unreachable
// Code after return, throw, break, or continue is unreachable

function example1() {
  console.log('This runs');
  return true;
  console.log('This never runs'); // Unreachable
}

function example2() {
  throw new Error('Error message');
  const x = 5; // Unreachable
}

for (let i = 0; i < 10; i++) {
  console.log(i);
  break;
  console.log('Never reached'); // Unreachable
}

function example3() {
  if (true) {
    throw new Error('Always thrown');
  }
  console.log('Unreachable after throw'); // Unreachable
}
