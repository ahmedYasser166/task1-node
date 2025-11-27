///////////////////////// Part 1 \\\\\\\\\\\\\\\\\\\\\\\\\\
/////////////////////////////////
//==========>  Q 1

// let sum = function (num) {
//   let reszilt = Number(num);
//   return reszilt + 7;
// };
// console.log(sum("5"));

/////////////////////////////////
//==========>  Q 2

// let check = function (value) {
//   if (!value) {
//     console.log("Invaled");
//   } else {
//     console.log("valid");
//   }
// };
// check(0);

/////////////////////////////////
//==========>  Q 3

// let checkEvenNumbers = function () {
//   for (let i = 1; i < 10; i++) {
//     if (i % 2 === 0) {
//       continue;
//     }
//     console.log(i);
//   }
// };
// checkEvenNumbers();

/////////////////////////////////
//==========>  Q 4

// let numbers = [1, 2, 3, 4, 5, 6, 7, 8];

// let res = numbers.filter(function (num) {
//   return num % 2 === 0;
// });
// console.log(res);

/////////////////////////////////
//==========>  Q 5

// let numbers1 = [1, 2, 3, 4];
// let numbers2 = [6, 8];
// let merge = [...numbers1, ...numbers2];
// console.log(merge);

/////////////////////////////////
//==========>  Q 6

// let getDay = function (num) {
//   switch (num) {
//     case 1:
//       return "Sunday";
//     case 2:
//       return "Monday";
//     case 3:
//       return "Tuesday";
//     case 4:
//       return "Wednesday";
//     case 5:
//       return "Thursday";
//     case 6:
//       return "Friday";
//     case 7:
//       return "Saturday";
//     default:
//       return "Invalid Day";
//   }
// };
// console.log(getDay(4));

/////////////////////////////////
//==========>  Q 7

// let arr = ['a', 'ab', 'abc', 'abcd'];
// let lengths = arr.map(function(word){
// return word.length
// })
// console.log(lengths);

/////////////////////////////////
//==========>  Q 8

// let checkNum = function (num) {
//   if (num % 3 === 0 && num % 5 === 0) {
//     console.log("Divisible by both");
//   } else {
//     console.log("It is not divisible by both");
//   }
// };
// checkNum(30);

/////////////////////////////////
//==========>  Q 9
// let square = function (num) {
//   return num * num;
// };
// console.log(square(5));

/////////////////////////////////
//==========>  Q 10

// let user = { userName: "Ahmed", age: "22" };
// let formatUser = function () {
//   let { userName, age } = user;
//   return `${userName} is ${age} years old`;
// };
// console.log(formatUser());

/////////////////////////////////
//==========>  Q 11

// let sum = function (...numbers) {
//   let all = 0 ;
//  for (let i of numbers) {
//     all += i;
//   }
//   return all
// };
// console.log(sum(4, 40, 4));

/////////////////////////////////
//==========>  Q 12
// function successMsg() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("Success");
//     }, 3000);
//   });
// }

// successMsg().then((message) => console.log({message}));

/////////////////////////////////
//==========>  Q 13

// let LargestNumber = function (arr) {
// return Math.max(...arr);
// };

// console.log(LargestNumber([1, 2, 3, 4, 5, 6, 7, 66]));

/////////////////////////////////
//==========>  Q 14

// let userName = { name: "John", age: 30 };

// function getKeys(obj) {
//   return Object.keys(obj);
// }

// console.log(getKeys(userName));

/////////////////////////////////
//==========>  Q 15

// let text = "The quick brown fox"
// function splitText(text){
// return text.split(" ")
// }
// console.log(splitText(text))

/////////////////////////////////
///////////////////////// Part 2 \\\\\\\\\\\\\\\\\\\\\\\\\\
//==========>  Q 1
// forEach => نسخدمها مع ال arrays
//  مفيهاش break أو continue
//نستخدمها  لو عايز ننفذ عملية على كل عنصر بدون التحكم في سير اللوب

// for...of => مستخدمها مع أي Iterable زي Array و String و Map
//  ينفع نستخدم فيها break و continue
//  نستخدمها لو محتاج تتحكم في اللوب توقفها مثلا أو تكملها حسب شرط
/////////////////////////////////
//==========>  Q 2

// Hoisting => سلوك في الجافا بيخلّي declarations للمتغيرات والدوال تتحرك لفوق ال scope قبل تنفيذ الكود
// مثال =>console.log(i); // undefined
// var i = 5;
//
// Temporal Dead Zone=>هي الفترة الزمنية بين رفع المتغير بالـ hoisting وبين اللحظة اللي يتعرف فيها فعليا
// مثال =>console.log(x); // Error
// let x = 10;
/////////////////////////////////

//==========>  Q 3
// == يقارن القيم بعد تحويل النوع تلقائيًا
//    === يقارن القيم والنوع مع بعض بدون تحويل
/////////////////////////////////
//==========>  Q 4
// try–catch بيخليني أجرب كود ممكن يبوظ، ولو حصل Error بدل ما البرنامج يقف الcatch بتلقطه وبتتعامل معاه.
//
// وفي async مهم جدا لأن أي await ممكن يرجع Error فجأة ف try–catch بيمنع الكود يكسر وبيخلّيك تتحكم في الغلط.

/////////////////////////////////
//==========>  Q 5
// الفرق إن التحويل (type conversion) أنا اللي بعمله بإيديا لكن الcoercion الجافاسكريبت بتعمله لوحدها.
// مثال على conversion:
// Number("5"); // 5
// مثال على coercion
// "5" * 2; // 10
/////////////////////////////////
