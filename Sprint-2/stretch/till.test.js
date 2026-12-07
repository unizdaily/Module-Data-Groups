const totalTill = require("./till.js");

// 440 pence should be shown as pounds with two decimal places.
test("returns the total of the till in pounds", () => {
  const till = { "1p": 10, "5p": 6, "50p": 4, "20p": 10 };

  expect(totalTill(till)).toEqual("£4.40");
});

// An empty till has no money in it.
test("returns £0.00 for an empty till", () => {
  expect(totalTill({})).toEqual("£0.00");
});