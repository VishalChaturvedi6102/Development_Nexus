/*
Check if Three Integers are in Range 50–99

Write a JavaScript program to check whether three given integer values are in the range 50..99 (inclusive). Return true if one or more of them are in the specified range.

This JavaScript program checks if any of three given integers fall within the range of 50 to 99 (inclusive). It evaluates each integer to see if it is within this range and returns true if at least one of the integers meets the condition.

Output :-
true
false
true
true

*/

const check_three_nums = (x, y, z) => (x >= 50 && x <= 99) || (y >= 50 && y <= 99) || (z >= 50 && z <= 99);

console.log(check_three_nums(50, 90, 99));

console.log(check_three_nums(5, 9, 199));

console.log(check_three_nums(65, 89, 199));

console.log(check_three_nums(65, 9, 199));
