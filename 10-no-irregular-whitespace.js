// ESLint rule: no-irregular-whitespace
// Using irregular whitespace characters (non-breaking spaces, etc.)

// Examples with irregular whitespace characters
const name = "John"; // Contains non-breaking space instead of regular space
const value =     42; // Could contain other whitespace characters

function test() {
  const message = "Hello world"; // Irregular whitespace between characters
}

// Irregular whitespace in various places
const obj = {
  key:    "value" // Irregular whitespace
};

if (true)    {
  console.log("test");
}

// This is actually hard to display in comments since editors may auto-convert
// But irregular whitespace characters like:
// - Non-breaking space (U+00A0)
// - en-quad (U+2000)
// - em-quad (U+2001)
// - figure space (U+2007)
// - thin space (U+2009)
// - hair space (U+200A)
// - zero-width space (U+200B)
// - zero-width non-joiner (U+200C)
// - zero-width joiner (U+200D)
// - left-to-right mark (U+200E)
// - right-to-left mark (U+200F)
// - line separator (U+2028)
// - paragraph separator (U+2029)

// Can cause these errors when used in code
const example = "test";
