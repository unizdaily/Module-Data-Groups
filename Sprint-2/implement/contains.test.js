const contains = require("./contains.js");

/*
Implement a function called contains that checks an object contains a
particular property

E.g. contains({a: 1, b: 2}, 'a') // returns true
as the object contains a key of 'a'

E.g. contains({a: 1, b: 2}, 'c') // returns false
as the object doesn't contains a key of 'c'
*/

// Acceptance criteria:

// Given a contains function
// When passed an object and a property name
// Then it should return true if the object contains the property, false otherwise

// I check one property that exists and one that doesn't.
test("returns true only if the object contains the property", () => {
    const object = { a: 1, b: 2 };
  
    expect(contains(object, "b")).toEqual(true);
    expect(contains(object, "c")).toEqual(false);
});

// Given an empty object
// When passed to contains
// Then it should return false
test("contains on empty object returns false", () => {
    expect(contains({}, "a")).toEqual(false)
});

// Given an object with properties
// When passed to contains with an existing property name
// Then it should return true

// The object has the key "a", so I expect true.
test("returns true when the property exists", () => {
    expect(contains({ a: 1, b: 2 }, "a")).toEqual(true);
});

// Given an object with properties
// When passed to contains with a non-existent property name
// Then it should return false

// The object has no key "c", so I expect false.
test("returns false when the property does not exist", () => {
    expect(contains({ a: 1, b: 2 }, "c")).toEqual(false);
});

// Given invalid parameters like an array
// When passed to contains
// Then it should return false or throw an error

// An array has a "0" key, so this checks that I reject arrays
// instead of just looking up the property.
test("returns false for invalid parameters", () => {
    expect(contains(["a", "b"], "0")).toEqual(false);
    expect(contains(null, "a")).toEqual(false);
});