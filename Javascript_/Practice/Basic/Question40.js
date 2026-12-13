/*
Check if Integer is 8 or Difference/Sum Equals 8

Write a JavaScript program to check from two given integers whether one of them is 8 or their sum or difference is 8.
This JavaScript program checks two given integers to see if one of them is 8 or if their sum or difference is 8. If any of these conditions are met, it returns true; otherwise, it returns false.

Output :
true
true
true
false
*/


function check8(x, y) {
  if (x == 8 || y == 8) {
    return true;
  }

  if (x + y == 8 || Math.abs(x - y) == 8)
  {
    return true;
  }

  return false;
}

console.log(check8(7, 8));
console.log(check8(16, 8));
console.log(check8(24, 32));
console.log(check8(17, 18));