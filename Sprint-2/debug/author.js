// Predict and explain first...
/* I predict that this code will give an error, because for...of works
on arrays, and author is an object, not an array. */

// This program attempts to log out all the property values in the object.
// But it isn't working. Explain why first and then fix the problem

/* I was right: it throws "TypeError: author is not iterable".
Object.values() gives me an array of the property values,
so for...of can loop over it. */

const author = {
  firstName: "Zadie",
  lastName: "Smith",
  occupation: "writer",
  age: 40,
  alive: true,
};

for (const value of Object.values(author)) {
  console.log(value);
}
