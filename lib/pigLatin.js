'use strict';

let pigLatin = function(english){

  const vowels = ['a', 'e', 'i', 'o', 'u'];

  return english
    .split(" ")
    .map(word => {

      // starts with vowel
      if (vowels.includes(word[0].toLowerCase())) {
        return word + "ay";
      }

      // starts with consonant(s)
      let index = 0;

      while (
        index < word.length &&
        !vowels.includes(word[index].toLowerCase())
      ) {
        index++;
      }

      return word.slice(index) + word.slice(0, index) + "ay";
    })
    .join(" ");
};

module.exports = pigLatin;