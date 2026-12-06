function contains(object, propertyName) {
    // I return false for anything that isn't a plain object, such as
    // null or an array, because typeof alone says "object" for both.
    if (typeof object !== "object" || object === null || Array.isArray(object)) {
      return false;
    }
    // Object.hasOwn() is true only if the object itself has that property.
    return Object.hasOwn(object, propertyName);
}

module.exports = contains;