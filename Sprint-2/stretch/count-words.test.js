const countWords = require("./count-words.js");

// Each word should be a key, and its count the value.
test("counts how many times each word appears", () => {
  expect(countWords("you and me and you")).toEqual({ you: 2, and: 2, me: 1 });
});

// Punctuation and capital letters should not create different words.
test("ignores punctuation and case", () => {
  expect(countWords("Hello, hello! HELLO?")).toEqual({ hello: 3 });
});

// toEqual ignores key order, so I check the order of the keys separately.
test("orders words from most to least common", () => {
  expect(Object.keys(countWords("a b b c c c"))).toEqual(["c", "b", "a"]);
});

// There are no words to count in an empty string.
test("returns an empty object for an empty string", () => {
  expect(countWords("")).toEqual({});
});