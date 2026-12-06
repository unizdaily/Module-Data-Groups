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

  // I find the middle position of the sorted numbers.
  const middleIndex = Math.floor(numbers.length / 2);
  // If the count is odd (like [1, 2, 3]), there is one middle number,
  // so I return it directly.
  // I use numbers[middleIndex] to read the value without removing it.
  if (numbers.length % 2 === 1) {
    return numbers[middleIndex];
  }
  // If the count is even (like [1, 2, 3, 4]), there are two middle numbers,
  // so the median is their average: (2 + 3) / 2 = 2.5
  return (numbers[middleIndex - 1] + numbers[middleIndex]) / 2;
}

module.exports = calculateMedian;
