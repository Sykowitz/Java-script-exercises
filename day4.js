// 1
// let friuts = ["Alim", "Banana", "Jurj"];
// console.log(friuts);

//2
// let friuts = ["Alim", "Banana", "Jurj"];
// console.log(friuts[0]);

//3
// let friuts = ["Alim", "Banana", "Jurj"];
// console.log(friuts[1]);

//4
// let friuts = ["Alim", "Banana", "Jurj"];
// console.log(friuts.length);

//5
// let friuts = ["Alim", "Banana", "Jurj"];
// console.log(friuts[friuts.length - 1]);

//6
// let friuts = ["Alim", "Banana", "Jurj"];
// friuts.splice(1, 1, "Usan uzem");
// console.log(friuts);

//7
// let friuts = ["Alim", "Banana", "Jurj"];
// friuts.push("Usan uzem");
// console.log(friuts);

//8
// let friuts = ["Дэвтэр", "Бал", "Баллуур"];
// let removedItem = friuts.pop();
// console.log(friuts);
// console.log(removedItem);

//9
// let friuts = ["Бат", "Ану"];
// friuts.unshift("Bold");
// console.log(friuts);

//10
// let friuts = ["Болд", "Бат", "Ану"];
// let removedItem = friuts.shift(0, 1);
// console.log(friuts);
// console.log(removedItem);

//MEDIUM______________________________

//1
// let numbers = [15, 25, 10];
// console.log(numbers[0] + numbers[1] + numbers[2]);

//2
// let numbers = [80, 90, 100];
// console.log((numbers[0] + numbers[1] + numbers[2]) / numbers.length);

//3
// let names = ["Бат", "Ану"];
// let temp = names[0];
// names[0] = names[1];
// names[1] = temp;
// console.log(names); // ["Ану", "Бат"]

//4
// let fruits = ["Алим", "Банана", "Жүрж"];
// if (fruits.includes("Банана")) {
//   console.log("Банана байна");
// }

//5
// students = ["Бат", "Ану", "Болд", "Сараа"];
// console.log(students.indexOf("Ану"));

//6
// let cart = [];
// if (cart.length > 0) {
//   console.log("Sagsand baraa baina");
// } else {
//   console.log("Sags hooson baina.");
// }

//7
// let students = ["Bat", "Anu"];
// let newStudent = "Saraa";
// if (students.includes(newStudent)) {
//   console.log("Ner davhardsan baina");
// } else {
//   students.push(newStudent);
//   console.log(students);
// }

//8
// let groupA = ["Бат", "Ану"];
// let groupB = ["Болд", "Сараа"];
// let allStudents = groupA.concat(groupB);
// console.log(allStudents);

// //9
// numbers = [10, 20, 30, 40, 50];
// console.log(numbers.slice(1, 4));

// //10
// let colors = ["Улаан", "Ногоон", "Цэнхэр", "Шар"];
// let remove = colors.splice(1, 1);
// console.log(colors);

//HARD______________________________

// 1
// let original = ["Бат", "Ану", "Болд"];
// let copy = [...original];
// copy[0] = "Сараа";
// console.log(original);
// console.log(copy);

// 2
// let days = ["Даваа", "Лхагва"];
// days.splice(1, 0, "Мягмар");
// console.log(days);

// 3
// let words = ["Би", "JavaScript", "сурч", "байна."];
// let newWords = words.join(" ");
// console.log(newWords);

// 4
// let queue = ["Бат", "Ану"];
// let served = queue.splice(0, 1);
// let newCustomer = queue.push("Болд", "Сараа");
// let vipAdded = queue.unshift("Тэмүүлэн");
// console.log(queue);

// 5
// let scores = [72, 95, 88, 61];
// let maxScore = [...scores];
// let minScore = [...scores];
// console.log(Math.max(...maxScore));
// console.log(Math.min(...minScore));
// console.log(Math.max(...maxScore) - Math.min(...minScore));

// 6. Сүүлийнхийг эхэнд шилжүүлэх
// let numbers = [1, 2, 3, 4, 5];
// let removedNumber = numbers.pop();
// numbers.unshift(removedNumber);
// console.log(numbers);

// 7. Нэрийг олж солих
// let names = ["Бат", "Ану", "Болд"];
// if (names.indexOf("Ану") > -1) {
//   names.splice(names.indexOf("Ану"), 1, "Сараа");
// } else {
//   console.log("Олдсонгүй");
// }
// console.log(names);

// 8
// let score = [78, 85, 92, 64];
// let sum = [score[0] + score[1] + score[2] + score[3]];
// let average = sum / score.length;
// let result = average.toFixed(1);
// if (result >= 80) {
//   console.log("Тэнцсэн");
//   console.log(result);
// } else {
//   console.log("Тэнцээгүй");
//   console.log(result);
// }

// 9. Давхардалгүй нэгтгэх
// let a = ["Алим", "Банана"];
// let b = ["Банана", "Жүрж"];
// let all = [...a];
// console.log("all first", typeof all);

// if (a.includes(b[0])) {
//   console.log("davhardaj bn");
// } else {
//   all.push(b[0]);
// }

// if (a.includes(b[1])) {
//   console.log("davhardaj bn");
// } else {
//   all.push(b[1]);
// }

// console.log(all);

// 10. Массивыг голоор нь хуваах
// arr = [3, 8, 1, 9, 4] массив зарла. Голын индексийг Math.floor(arr.length / 2) гэж ол. slice() ашиглан голын өмнөх хэсэг, голын элемент, голын дараах хэсгийг тус тусад нь хэвлэ.
// Expected output:
// [3, 8]
// 1
// [9, 4]
let arr = [3, 8, 1, 9, 4];
let middle = Math.floor(arr.length / 2);
let middleLeft = Math.floor(arr.length / 2) - 1;
let middleRight = Math.floor(arr.length / 2) + 1;
console.log(middleLeft);

console.log(arr[middle]);
console.log(arr.slice(middleRight));
