function parseQueryString(queryString) {
  const queryParams = {};
  if (queryString.length === 0) {
    return queryParams;
  }
  const keyValuePairs = queryString.split("&");

  for (const pair of keyValuePairs) {
    // An empty pair has no key or value, so I skip it.
    if (pair === "") {
      continue;
    }
    // I split only at the first "=", so any later "=" stays in the value.
    // join("=") puts the rest of the pieces back together.
    const [key, ...valueParts] = pair.split("=");
    // queryParams[key] = valueParts.join("=");
    
    // I decode after splitting, so an encoded "&" or "=" is not
    // treated as a separator.
    queryParams[decodeURIComponent(key)] = decodeURIComponent(
      valueParts.join("=")
    );
  }

  return queryParams;
}

module.exports = parseQueryString;
