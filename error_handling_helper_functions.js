function inputValidation(input) {
  try {
    if (input === undefined || input === null) {
      throw new Error("Input is required.");
    }

    if (typeof input !== "string") {
      throw new TypeError("Input must be a string.");
    }

    if (input.trim() === "") {
      throw new RangeError("Input cannot be an empty string.");
    }

    console.log("Input is valid:", input);
    return true;
  } catch (error) {
    console.error(`Validation Error: ${error.name} - ${error.message}`);
    return false;
  }
}

function demonstratingErrors(value) {
  try {
    if (typeof value !== "number") {
      throw new TypeError("Expected a number.");
    }

    if (value < 0) {
      throw new RangeError("Number must be non-negative.");
    }

    if (isNaN(value)) {
      throw new Error("Value is NaN (Not a Number).");
    }

    console.log(`Value is valid: ${value}`);
  } catch (error) {
    console.error(`Caught error: ${error.name} - ${error.message}`);
  } finally {
    console.log("Finished checking value.\n");
  }
}

const Helpers = {
  capitalize: (str) => str.charAt(0).toUpperCase() + str.slice(1),
  reverse: (str) => str.split("").reverse().join(""),
  countWords: (str) => str.trim().split(/\s+/).length,
  truncate: (str, length) =>
    str.length > length ? str.substring(0, length) + "..." : str,
};

const arrayHelpers = {
  getMax: (arr) => Math.max(...arr),
  getMin: (arr) => Math.min(...arr),
  average: (arr) => arr.reduce((sum, num) => sum + num, 0) / arr.length,
  removeDuplicates: (arr) => [...new Set(arr)],
};

console.log("User Input Validation ");
inputValidation("Hello World");
inputValidation("");
inputValidation(123);
console.log("\n");

console.log(" Demonstrating Error Handling ");
demonstratingErrors(5);
demonstratingErrors(-3);
demonstratingErrors("abc");
console.log("\n");

console.log(" String Helpers ");
console.log(Helpers.capitalize("hello"));
console.log(Helpers.reverse("hello"));
console.log(Helpers.countWords("This is a test sentence."));
console.log(Helpers.truncate("This is a long sentence.", 10));
console.log("\n");

console.log(" Array Helpers ");
const nums = [1, 2, 3, 4, 5, 3, 2];
console.log("Max:", arrayHelpers.getMax(nums));
console.log("Min:", arrayHelpers.getMin(nums));
console.log("Average:", arrayHelpers.average(nums));
console.log("Without Duplicates:", arrayHelpers.removeDuplicates(nums));
