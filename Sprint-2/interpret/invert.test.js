const invert = require("./invert.js");

// The keys and values should swap places.
test("swaps the keys and values of an object", () => {
  expect(invert({ a: 1, b: 2 })).toEqual({ 1: "a", 2: "b" });
});

// An empty object has nothing to swap.
test("returns an empty object for an empty object", () => {
  expect(invert({})).toEqual({});
});