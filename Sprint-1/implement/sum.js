function sum(elements) {
    // I keep only real numbers, so other values are ignored.
    const numbers = elements.filter((item) => typeof item === "number");

    // reduce() adds each number to a running total that starts at 0,
    // so an empty array returns 0.
    return numbers.reduce((total, number) => total + number, 0);
}

module.exports = sum;
