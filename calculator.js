// STEP 1-3
function addTwoAndSeven() {
  return 2 + 7;
}
console.log(addTwoAndSeven());

// STEP 4
function addThreeAndFour() {
  return 3 + 4;
}
console.log(addThreeAndFour());

// STEP 5-9 (Reusable function)
function calculateSum(num1, num2) {
  return num1 + num2;
}

console.log(calculateSum(2, 5));
console.log(calculateSum(10, 10));
console.log(calculateSum(5, 5));

// STEP 10-11 (Subtraction)
function calculateDifference(num1, num2) {
  return num1 - num2;
}

console.log(calculateDifference(22, 5));
console.log(calculateDifference(12, 1));
console.log(calculateDifference(17, 9));

// STEP 12 (Multiplication)
function calculateProduct(num1, num2) {
  return num1 * num2;
}

console.log(calculateProduct(13, 5));

// STEP 13-15 (Division with error handling)
function calculateQuotient(num1, num2) {
  if (num2 === 0) {
    return "Error: Division by zero";
  }
  return num1 / num2;
}

console.log(calculateQuotient(7, 11));
console.log(calculateQuotient(3, 0)); // test edge case

// STEP 16-17 (Square)
function calculateSquare(num) {
  return num ** 2;
}

console.log(calculateSquare(2));
console.log(calculateSquare(9));

// STEP 18-19 (Square Root)
function calculateSquareRoot(num) {
  return Math.sqrt(num);
}

console.log(calculateSquareRoot(25));
console.log(calculateSquareRoot(100));