// ESLint rule: no-extra-semi
// Unnecessary semicolons

const x = 1;; // Extra semicolon
  console.log(x);

function foo() {
  console.log('test');
};; // Extra semicolons

const obj = {
  a: 1,
  b: 2
};; // Extra semicolon

if (true) {
  console.log('yes');
}; // Extra semicolon

const arr = [1, 2, 3];; // Extra semicolon

class MyClass {
  constructor() {
    this.value = 0;
  };; // Extra semicolons
}

// This is allowed (though unusual):
const y = 5
; // Intentional line break (still not recommended)

// Extra semicolons in for loops are usually inside block but this is common mistake:
for (let i = 0; i < 5; i++); { // ; creates empty statement, then block runs once
  console.log(i);
}
