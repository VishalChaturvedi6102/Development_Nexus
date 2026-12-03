/*
Find Largest of Three Integers

Write a JavaScript program to find the largest of three given integers.

This JavaScript program takes three integers as input and determines the largest among them. It compares the integers using conditional statements and returns the highest value.
*/
function max_of_three(x, y, z) {
  let max_val = 0;

  if (x > y) {
   
    max_val = x;
  } else {
    max_val = y;
  }
  if (z > max_val) {
    
    max_val = z;
  }
  return max_val;
}

console.log(max_of_three(1, 0, 1));
console.log(max_of_three(0, -10, -20));
console.log(max_of_three(1000, 510, 440)); 
