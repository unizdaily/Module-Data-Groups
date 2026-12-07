const tally = require("./tally.js");

/**
 * tally array
 *
 * In this task, you'll need to implement a function called tally
 * that will take a list of items and count the frequency of each item
 * in an array
 *
 * For example:
 *
 * tally(['a']), target output: { a: 1 }
 * tally(['a', 'a', 'a']), target output: { a: 3 }
 * tally(['a', 'a', 'b', 'c']), target output: { a : 2, b: 1, c: 1 }
 */

// Acceptance criteria:

// Given a function called tally
// When passed an array of items
// Then it should return an object containing the count for each unique item

// I use items that each appear a different number of times,
// to check that every count is correct.
test("returns an object with the count for each unique item", () => {
    const items = ["x", "y", "x", "z", "x", "y"];
  
    expect(tally(items)).toEqual({ x: 3, y: 2, z: 1 });
});

// Given an empty array
// When passed to tally
// Then it should return an empty object
// With no items to count, I expect an empty object.
test("tally on an empty array returns an empty object", () => {
    expect(tally([])).toEqual({});
});

// Given an array with duplicate items
// When passed to tally
// Then it should return counts for each unique item

// "a" appears twice, while "b" and "c" appear once each.
test("counts each unique item", () => {
    expect(tally(["a", "a", "b", "c"])).toEqual({ a: 2, b: 1, c: 1 });
});

// Given an invalid input like a string
// When passed to tally
// Then it should throw an error

// A string is not an array, so I expect an error.
// I wrap the call in a function so Jest can catch the error.
test("throws an error for invalid input", () => {
    expect(() => tally("aabc")).toThrow("tally expects an array");
});
