function createLookup(pairs) {
  // Object.fromEntries() turns an array of [key, value] pairs into an
  // object, so each country code becomes a key for its currency code.
  return Object.fromEntries(pairs);
}

module.exports = createLookup;
