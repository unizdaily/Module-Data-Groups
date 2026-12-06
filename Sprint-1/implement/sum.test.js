/* Sum the numbers in an array

In this kata, you will need to implement a function that sums the numerical elements of an array

E.g. sum([10, 20, 30]), target output: 60
E.g. sum(['hey', 10, 'hi', 60, 10]), target output: 80 (ignore any non-numerical elements)
*/

const sum = require("./sum.js");

// Acceptance Criteria:

// Given an empty array
// When passed to the sum function
// Then it should return 0
// There is nothing to add, so the total is 0.
test("given an empty array, returns 0", () => {
    expect(sum([])).toEqual(0);
});

// Given an array with just one number
// When passed to the sum function
// Then it should return that number

// With only one number, the total is that number.
test("given one number, returns that number", () => {
    expect(sum([7])).toEqual(7);
});

// Given an array containing negative numbers
// When passed to the sum function
// Then it should still return the correct total sum

// I mix positive and negative numbers to check that
// the negative ones are subtracted from the total.
test("given negative numbers, returns the correct total", () => {
    expect(sum([10, -5, -20])).toEqual(-15);
});

// Given an array with decimal/float numbers
// When passed to the sum function
// Then it should return the correct total sum

// I use decimals that add up exactly, because some decimals
// like 0.1 + 0.2 give a tiny rounding error in JavaScript.
test("given decimal numbers, returns the correct total", () => {
    expect(sum([1.5, 2.25, 3])).toEqual(6.75);
});

// Given an array containing non-number values
// When passed to the sum function
// Then it should ignore the non-numerical values and return the sum of the numerical elements

// I expect the strings to be skipped, so only 10 + 60 + 10 is added.
test("ignores non-numeric values", () => {
    expect(sum(["hey", 10, "hi", 60, 10])).toEqual(80);
});

// Given an array with only non-number values
// When passed to the sum function
// Then it should return the least surprising value given how it behaves for all other inputs

// With no numbers to add, I expect 0, the same as an empty array.
test("given only non-numeric values, returns 0", () => {
    expect(sum(["hey", null, undefined])).toEqual(0);
});