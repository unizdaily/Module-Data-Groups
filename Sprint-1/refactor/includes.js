// Refactor the implementation of includes to use a for...of loop

function includes(list, target) {
// for...of gives me each element directly, so I don't need an index.
  for (const element of list) {
    if (element === target) {
      return true;
    }
  }
  return false;
}

module.exports = includes;
