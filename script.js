function isPalindrome(word) {

    // converting it to lowercase
    word = word.toLowerCase();

    // Remove spaces
    word = word.replaceAll(" ", "");

    // creating an empty sstring
    let reverseWord = "";

    // reversing the word 
    for (let i = word.length - 1; i >= 0; i--) {
        reverseWord = reverseWord + word[i];
    }

    // checking if both words are the same
    if (word == reverseWord) {
        return true;
    } else {
        return false;
    }

}


console.log(isPalindrome("Madam"));
console.log(isPalindrome("Hello"));
console.log(isPalindrome("Nurses Run"));