/*
Check if Integer is in Range 40–10,000

Write a JavaScript program to check whether a given number exists in the range 40..10000.
For example 40 presents in 40 and 4000.

This JavaScript program verifies whether a given number falls within the inclusive range of 40 to 10,000. It checks if the number is greater than or equal to 40 and less than or equal to 10,000. If the number satisfies this condition, it returns true; otherwise, it returns false.

Output:
true
true
false
*/


function test_digit(n) {
   
   if (n < 40 || n > 10000)
       return false;
   else
      
       if (n >= 40 && n <= 10000)
          
           return true;
}

console.log(test_digit(45));
console.log(test_digit(79));
console.log(test_digit(30));
