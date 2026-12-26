/*
Sort Letters Alphabetically in String

Write a JavaScript program to convert letters of a given string alphabetically.

This JavaScript program takes a string and sorts its letters in alphabetical order. It splits the string into an array of characters, sorts the array, and then joins the sorted characters back into a string.

Output:
Phnoty
Eceeirssx

*/



function alphabet_Soup(str) { 

    return str.split("").sort().join("");
         
}

console.log(alphabet_Soup("Python"));
console.log(alphabet_Soup("Exercises"));