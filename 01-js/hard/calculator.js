/*
  Implement a class `Calculator` having below methods
    - initialise a result variable in the constructor and keep updating it after every arithmetic operation
    - add: takes a number and adds it to the result
    - subtract: takes a number and subtracts it from the result
    - multiply: takes a number and multiply it to the result
    - divide: takes a number and divide it to the result
    - clear: makes the `result` variable to 0
    - getResult: returns the value of `result` variable
    - calculate: takes a string expression which can take multi-arithmetic operations and give its result
      example input: `10 +   2 *    (   6 - (4 + 1) / 2) + 7`
      Points to Note: 
        1. the input can have multiple continuous spaces, you're supposed to avoid them and parse the expression correctly
        2. the input can have invalid non-numerical characters like `5 + abc`, you're supposed to throw error for such inputs

  Once you've implemented the logic, test your code by running
*/

class Calculator {
  constructor() {
    this.result = 0;
  }
  add(x) {
    this.result += x;
  }
  subtract(x) {
    this.result -= x;
  }
  multiply(x) {
    this.result *= x;
  }
  divide(x) {
    if(x === 0)throw new Error();
    this.result /= x;
  
  }
  clear() {
    this.result = 0;
  }
  getResult() {
    return this.result;
  }
  // calculate(expression) {
  //   lst = [];
  //   for (let index = 0; index < expression.length; ++index)
  //     if (expression[index] == " ") continue;
  //     else if (expression[index] >= "0" && expression[index] <= "9")
  //       lst.append(expression[index] - "0");
  //     else if (
  //       expression[index] == "*" ||
  //       expression[index] == "/" ||
  //       expression[index] == "+" ||
  //       expression[index] == "-"
  //     )
  //       lst.append(expression[index] - "0");
  //     else throw "Wrong input";
  //     // BODMAS
  // }
 calculate(expression) {
  // Remove all spaces first
  const cleanExpression = expression.replace(/\s+/g, '');
  
  // Validate characters - only allow numbers, operators, parentheses, and decimal points
  if (!/^[0-9+\-*/().]+$/.test(cleanExpression)) {
    throw new Error("Invalid characters in expression");
  }
  
  // Check for valid parentheses
  let parenthesesCount = 0;
  for (let char of cleanExpression) {
    if (char === '(') parenthesesCount++;
    if (char === ')') parenthesesCount--;
    if (parenthesesCount < 0) throw new Error("Invalid parentheses");
  }
  if (parenthesesCount !== 0) throw new Error("Invalid parentheses");
  
  // Check for division by zero in the expression
  if (/\/\s*0(?!\d)/.test(expression)) {
    throw new Error("Division by zero");
  }
  
  try {
    // Use Function constructor to safely evaluate the mathematical expression
    const result = Function(`"use strict"; return (${cleanExpression})`)();
    
    // Check if result is a valid number
    if (!isFinite(result)) {
      throw new Error("Invalid expression result");
    }
    
    this.result = result;
    return this.result;
  } catch (error) {
    throw new Error("Invalid expression");
  }
}
}

module.exports = Calculator;
