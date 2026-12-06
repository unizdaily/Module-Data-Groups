// You are given an implementation of calculateMode

// calculateMode's implementation can be broken down into two stages:

// Stage 1. One part of the code tracks the frequency of each value
// Stage 2. The other part finds the value with the highest frequency

// refactor calculateMode by splitting up the code
// into smaller functions using the stages above

// Stage 1: I count how many times each number appears.
function countFrequencies(list) {
  const freqs = new Map();

  for (const num of list) {
    if (typeof num !== "number") {
      continue;
    }

    freqs.set(num, (freqs.get(num) || 0) + 1);
  }

  return freqs;
}

// Stage 2: I find the number with the highest count.
// If there are no numbers, I return NaN.
function findMostFrequent(freqs) {
  let maxFreq = 0;
  let mode = NaN;

  for (const [num, freq] of freqs) {
    if (freq > maxFreq) {
      mode = num;
      maxFreq = freq;
    }
  }

  return mode;
}

function calculateMode(list) {
  return findMostFrequent(countFrequencies(list));
}

module.exports = calculateMode;
