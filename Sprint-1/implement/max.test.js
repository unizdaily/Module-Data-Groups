/* Find the maximum element of an array of numbers

In this kata, you will need to implement a function that find the largest numerical element of an array.

E.g. max([30, 50, 10, 40]), target output: 50
E.g. max(['hey', 10, 'hi', 60, 10]), target output: 60 (sum ignores any non-numerical elements)

You should implement this function in max.js, and add tests for it in this file.

We have set things up already so that this file can see your function from the other file.
*/

const findMax = require("./max.js");

// Given an empty array
// When passed to the max function
// Then it should return -Infinity
// Delete this test.todo and replace it with a test.

// An empty array has no largest number, so I expect -Infinity.
test("given an empty array, returns -Infinity", () => {
    expect(findMax([])).toEqual(-Infinity);
});

// Given an array with one number
// When passed to the max function
// Then it should return that number

// With only one number, that number is also the largest.
test("given one number, returns that number", () => {
    expect(findMax([7])).toEqual(7);
});

// Given an array with both positive and negative numbers
// When passed to the max function
// Then it should return the largest number overall

// The largest overall is the highest positive number.
test("given positive and negative numbers, returns the largest", () => {
    expect(findMax([-10, 5, 30, -2])).toEqual(30);
});

// Given an array with just negative numbers
// When passed to the max function
// Then it should return the closest one to zero

// With negatives, the largest is the one closest to zero.
test("given only negative numbers, returns the one closest to zero", () => {
    expect(findMax([-50, -3, -20])).toEqual(-3);
});

// Given an array with decimal numbers
// When passed to the max function
// Then it should return the largest decimal number

// 2.75 is larger than both 2.5 and 1.5.
test("given decimal numbers, returns the largest", () => {
    expect(findMax([1.5, 2.75, 2.5])).toEqual(2.75);
});

// Given an array with non-number values
// When passed to the max function
// Then it should return the max and ignore non-numeric values

// The strings are ignored, so the largest number is 60.
test("ignores non-numeric values", () => {
    expect(findMax(["hey", 10, "hi", 60, 10])).toEqual(60);
});

// Given an array with only non-number values
// When passed to the max function
// Then it should return the least surprising value given how it behaves for all other inputs

// There are no numbers, so it behaves like an empty array.
test("given only non-numeric values, returns -Infinity", () => {
    expect(findMax(["hey", null, undefined])).toEqual(-Infinity);
});