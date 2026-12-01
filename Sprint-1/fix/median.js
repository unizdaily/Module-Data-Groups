// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  // I check that the input is an array first
  // If it is null, undefined, a number, a string or an object,
  // there is no median, so I return null instead of crashing.
  if (!Array.isArray(list)) {
    return null;
  }

  // I make a new array that keeps only the items that are numbers.
  // Strings like "apple", null and undefined are filtered out.
  // filter() returns a new array, so the original list is not changed.
  const numbers = list.filter((item) => typeof item === "number");

  // If there are no numbers left after filtering (for example [] or
  // ["apple", null, undefined]), there is nothing to find the median of,
  // so I return null.
  if (numbers.length === 0) {
    return null;
  }
  
  // I sort the numbers from smallest to largest, because the median
  // is the middle value of an ordered list.
  // I pass (a, b) => a - b because sort() on its own compares numbers
  // as text, so [110, 20, 0] would sort wrongly as [0, 110, 20].
  // Sorting numbers is safe because it's my own copy, not the original list.
  numbers.sort((a, b) => a - b);

  const middleIndex = Math.floor(numbers.length / 2);
  const median = numbers.splice(middleIndex, 1)[0];
  return median;
}

module.exports = calculateMedian;
