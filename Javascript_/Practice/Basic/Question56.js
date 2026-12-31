/*
Divide Numbers and Format with Commas

Write a JavaScript program to divide two positive numbers and return the result as string with properly formatted commas.

This JavaScript program divides two positive numbers and formats the result with commas for thousands, millions, etc. It first performs the division and then converts the result to a string with commas added at appropriate places for better readability.

Output:
Result: 9,345.79
*/


function division_string_format(number1, number2) {
   
    if (number2 === 0) {
        return "Cannot divide by zero";
    }
    
    let result = number1 / number2;
    let formattedResult = result.toLocaleString(undefined, {maximumFractionDigits: 2});
    return formattedResult;
}
// Example 
let dividend = 1000000;
let divisor = 107;

let result = division_string_format(dividend, divisor);

console.log("Result: " + result);