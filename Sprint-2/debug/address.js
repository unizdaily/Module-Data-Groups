// Predict and explain first...
/* I predict that this code will log "My house number is 42",
because address[0] will get the first value in the object. */

// This code should log out the houseNumber from the address object
// but it isn't working...
// Fix anything that isn't working

/* My prediction was wrong: it logs "My house number is undefined".
Objects don't use number positions like arrays do. address[0] looks
for a property named "0", which doesn't exist, so I get undefined.
To fix it, I use the property name houseNumber. */

const address = {
  houseNumber: 42,
  street: "Imaginary Road",
  city: "Manchester",
  country: "England",
  postcode: "XYZ 123",
};

console.log(`My house number is ${address.houseNumber}`);
