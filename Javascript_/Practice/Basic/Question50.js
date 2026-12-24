/*
Capitalize First Letter of Each Word in String

Write a JavaScript program to capitalize the first letter of each word in a given string.

This JavaScript program capitalizes the first letter of each word in a given string. It splits the string into words, capitalizes the first letter of each word, and then joins the words back into a single string.

Output :
Write A JavaScript Program To Capitalize The First Letter Of Each Word Of A Given String.

*/


function capital_letter(str) 
{
    str = str.split(" ");

    for (var i = 0, x = str.length; i < x; i++) {
        str[i] = str[i][0].toUpperCase() + str[i].substr(1);
    }

    return str.join(" ");
}

console.log(capital_letter("Write a JavaScript program to capitalize the first letter of each word of a given string."));
