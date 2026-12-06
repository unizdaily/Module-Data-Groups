function dedupe(elements) {
    // A Set only stores each value once and keeps the order in which
    // values were first added, so the first occurrence is preserved.
    // I spread it into [] to get a new array and leave the original unchanged.
    return [...new Set(elements)];
  }
  
  module.exports = dedupe;