function findMax(elements) {
    // I keep only real numbers, so strings like "hey" are ignored.
    // Math.max() returns the largest of the values I spread into it.
    // With no values it returns -Infinity, which covers both an empty array
    // and an array with no numbers.
    const numbers = elements.filter((item) => typeof item === "number");
    return Math.max (...numbers);
}

module.exports = findMax;
