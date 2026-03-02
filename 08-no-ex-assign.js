// ESLint rule: no-ex-assign
// Reassigning the exception object in a catch clause

try {
  something();
} catch (error) {
  error = new Error('New error'); // Not allowed - reassigning catch parameter
  console.log(error);
}

try {
  riskyOperation();
} catch (e) {
  e = null; // Error: reassigning catch parameter
  console.log(e);
}

try {
  process();
} catch (err) {
  err = 'custom message'; // Not allowed - discard original error info
  throw err;
}

// The intent is usually to create a new variable instead
try {
  doSomething();
} catch (error) {
  const newError = new Error('Wrapped: ' + error.message);
  console.log(newError); // Correct approach
}
