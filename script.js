// ✅ 1. Найди самое длинное слово в строке
// Задание:
// Напиши функцию, которая возвращает самое длинное слово из строки.


function findLongestWord(sentence) {
    const words = sentence.split(" ");
    let longest = "";
  
    for (let word of words) {
      if (word.length > longest.length) {
        longest = word;
      }
    }
    return longest;
  }
  console.log(findLongestWord("JavaScript is the best programming language"));
  // Результ programming
  


//   ✅ 2. Проверь, является ли число палиндромом
// Задание:
// Число палиндром — это число, которое читается одинаково слева направо и справа налево, например 121, 1331.


function isPalindromeNumber(num) {
    const str = num.toString();
    return str === str.split("").reverse().join("");
  }
  console.log(isPalindromeNumber(12321)); // TRUE
  console.log(isPalindromeNumber(12345)); // FALSE
  

//   ✅ 3. Подсчёт количества гласных в строке
// Задание:
// Напиши функцию, которая возвращает количество гласных (a, e, i, o, u) в строке.


function countVowels(str) {
    const vowels = "aeiouAEIOU";
    let count = 0;
  
    for (let char of str) {
      if (vowels.includes(char)) {
        count++;
      }
    }
  
    return count;
  }
  console.log(countVowels("Hello World"));
  


//   ✅ 4. Фильтрация чётных чисел из массива
//   Задание:
//   Напиши функцию, которая возвращает новый массив только с чётными числами.



function filterEvenNumbers(arr) {
    return arr.filter(num => num % 2 === 0);
  }
  console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));
  


// 15:00 - 20:00