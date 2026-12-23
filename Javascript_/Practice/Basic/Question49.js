/*
Replace Each Character with Next Alphabet Letter

Write a JavaScript program to replace every character in a given string with the character following it in the alphabet. Convert vowels to uppercase.

This JavaScript program replaces each character in a string with the next character in the alphabet, and converts vowels to uppercase. It iterates through the string, modifies each character accordingly, and then constructs the new modified string.

Output :
QZUIPO
X4S
qIq
*/

function LetterChanges(text) {
    var s = text.split('');
    for (var i = 0; i < s.length; i++) {
        switch(s[i]) {
          case ' ':
            break;
          case 'z':
            s[i] = 'a';
            break;
          case 'Z':     
            s[i] = 'A';
            break;
          default:
            s[i] = String.fromCharCode(1 + s[i].charCodeAt(0));
        }

       
        switch(s[i]) {
          case 'a': case 'e': case 'i': case 'o': case 'u':
            s[i] = s[i].toUpperCase();
        }
    }
    return s.join('');
}
console.log(LetterChanges("PYTHON"));
console.log(LetterChanges("W3R"));
console.log(LetterChanges("php"));