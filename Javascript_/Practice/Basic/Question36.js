/*
Check if Last Digit of Three Integers is Same

Write a JavaScript program that checks whether the last digit of three positive integers is the same.

The program compares the last digits of three given positive integers. It returns true if all three integers share the same last digit, and false otherwise.

Output :
true
false
false
false
*/


function last_digit(x, y, z)
{
  if ((x > 0) && y > 0 && z > 0)
    {
    return (x % 10 == y % 10 && y % 10 == z % 10 && x % 10 == z% 10);
   }
  else
    return false;
}

console.log(last_digit(20, 30, 400));
console.log(last_digit(-20, 30, 400));
console.log(last_digit(20, -30, 400));
console.log(last_digit(20, 30, -400));