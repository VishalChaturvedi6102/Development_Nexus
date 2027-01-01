/*
Create String of Specified Copies

Write a JavaScript program to create a new string of specified copies (positive numbers) of a given string.

This JavaScript program takes a string and a positive number as inputs, then creates a new string by repeating the given string the specified number of times. The result is a single string made up of the original string copied multiple times.

Output:
abcabcabcabcabc
false
*/


function string_copies (str, n) 
{
  if (n < 0)
    return false;
  else
  return str.repeat(n);
}
console.log(string_copies("abc", 5));
console.log(string_copies("abc", 0));
console.log(string_copies("abc", -2));