// ESLint rule: no-dupe-args
// Duplicate parameter names in function definition

function bad(a, b, a) { // 'a' appears twice
  console.log(a, b);
}

const arrow = (x, y, x) => { // 'x' appears twice
  return x + y;
};

function another(param, value, param, extra) { // 'param' appears twice
  console.log(param);
}

// This causes the last occurrence to override earlier ones
function example(name, id, name) {
  console.log(name); // Uses the second 'name' parameter
}

example('first', 1, 'second'); // Logs: 'second'
