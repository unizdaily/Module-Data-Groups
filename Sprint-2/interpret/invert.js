// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    invertedObj[value] = key;
  }

  return invertedObj;
}

// I used this to check what invert returns while learning.
console.log(invert({a: 1, b:2 })); 

module.exports = invert;

// a) What is the current return value when invert is called with { a : 1 }
// It returns { key: 1 }

// b) What is the current return value when invert is called with { a: 1, b: 2 }
// It returns { key: 2 }

// c) What is the target return value when invert is called with {a : 1, b: 2}
// The target is { "1": "a", "2": "b" }

// c) What does Object.entries return? Why is it needed in this program?
// Object.entries returns an array of [key, value] pairs. It is needed so I can 
// loop over the object and get each key with its value.

// d) Explain why the current return value is different from the target output
// invertedObj.key creates a property literally called "key", not the key variable,
//  so each loop overwrites it. The key and value are also the wrong way round.

// e) Fix the implementation of invert (and write tests to prove it's fixed!)
