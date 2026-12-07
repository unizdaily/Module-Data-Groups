function tally(items) {
    // I only accept arrays, so a string or other input throws an error.
    if (!Array.isArray(items)) {
      throw new Error("tally expects an array");
    }
  
    const counts = {};
    for (const item of items) {
      // The first time I see an item I start from 0, then add 1.
      // Object.hasOwn() stops names like "toString" being mistaken
      // for items I have already counted.
      counts[item] = Object.hasOwn(counts, item) ? counts[item] + 1 : 1;
    }
    return counts;
}

module.exports = tally;
