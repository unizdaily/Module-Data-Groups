// In the prep, we implemented a function to parse query strings.
// Unfortunately, it contains several bugs!
// Below is one test case for an edge case the implementation doesn't handle well.
// Fix the implementation for this test, and try to think of as many other edge cases as possible - write tests and fix those too.

const parseQueryString = require("./querystring.js")

test("parses querystring values containing =", () => {
  expect(parseQueryString("equation=x=y+1")).toEqual({
    "equation": "x=y+1",
  });
});

// "&&" or a trailing "&" should not create an empty key.
test("ignores empty pairs", () => {
  expect(parseQueryString("a=1&&b=2&")).toEqual({ a: "1", b: "2" });
});

// %20 is a space and %26 is "&", in both keys and values.
test("decodes encoded keys and values", () => {
  expect(parseQueryString("full%20name=Tom%20%26%20Jerry")).toEqual({
    "full name": "Tom & Jerry",
  });
});