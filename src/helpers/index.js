function cleanString(str) {
  //it will check the type of input whether it is string or not
  if (typeof str === "string") {
    // trim() removes spaces
    // replace(/\s+/g, " ") converts multiple spaces into a single space
    return str.trim().replace(/\s+/g, " ");
  }

  //  if the input is not string it will return empty string
  return "";
}
function isEmpty(str) {
  // If the value is null, undefined, or an empty string
  // OR if the string becomes empty after cleaning
  if (!str || cleanString(str) === "") {
    return true;
  }

  // The string contains meaningful content
  return false;
}

module.exports = { cleanString, isEmpty };
