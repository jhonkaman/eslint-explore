// ESLint rule: no-dupe-case
// Duplicate case labels in switch statements

switch (value) {
  case 'a':
    console.log('First a');
    break;
  case 'b':
    console.log('B');
    break;
  case 'a': // Duplicate case label
    console.log('Second a - unreachable');
    break;
  default:
    console.log('Default');
}

switch (status) {
  case 1:
    console.log('Status 1');
  case 1: // Duplicate case
    console.log('Another 1');
    break;
  case 2:
    console.log('Status 2');
}

const type = 'admin';
switch (type) {
  case 'user':
  case 'user': // Duplicate case
    console.log('User');
    break;
  case 'admin':
    console.log('Admin');
    break;
}
