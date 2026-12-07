
    console.log("Press F12 to use the calculator.");
    console.log('Usage: calculate(num1, "operator", num2)');
    console.log('Available operators: "+", "-", "*", "/"');

    function calculate(num1, operator, num2) {
      if (typeof num1 !== "number" || typeof num2 !== "number") {
        return "Error: Please enter valid numbers.";
      }

      if (operator === "+") {
        return num1 + num2;
      } else if (operator === "-") {
        return num1 - num2;
      } else if (operator === "*") {
        return num1 * num2;
      } else if (operator === "/") {
        if (num2 === 0) {
          return "Error: Cannot divide by zero.";
        }
        return num1 / num2;
      } else {
        return 'Error: Invalid operator. Use "+", "-", "*", or "/".';
      }
    }