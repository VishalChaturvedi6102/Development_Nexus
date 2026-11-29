/*
Check if String Starts with 'Java'

Write a JavaScript program to check whether a string starts with 'Java' if it does not otherwise.

This JavaScript program checks whether a given string starts with 'Java'. It uses a method to determine if the string begins with the specified substring 'Java'. If the string starts with 'Java', it returns true; otherwise, it returns false. This approach efficiently handles the comparison, providing a clear and concise solution.

Output :-

true
true
false
*/

function start_spec_str(str) {
  if (str.length < 4) {
    return false;
  }

  front = str.substring(0, 4);

  if (front == 'Java') {
    return true;
  } else {
    return false;
  }
}

console.log(start_spec_str("JavaScript"));
console.log(start_spec_str("Java"));
console.log(start_spec_str("Python")); 
