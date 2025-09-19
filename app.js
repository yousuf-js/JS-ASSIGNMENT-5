// Chapter 22-25

// Q 12

// var num = 35.36
// var str = num.toString();
// var answer = str.replace(".","");

// document.write( "<h1> "," Number: " + num +"<br>");
// document.write( "<h1> "," Result: " + answer);

// Q 14

// var items = ["cake", "apple pie", "cookie", "chips", "patties"];
// var userInput = prompt("Welcome! What do you want to order?");
// var searchItem = userInput.toLowerCase();

// if (items.includes(searchItem)) {
//   document.write(searchItem + " is available at index " + items.indexOf(searchItem) + " in our bakery.");
// } else {
//   document.write("We are sorry. " + searchItem + " is not available in our bakery.");
// }

// Q 15

// var password = prompt("Enter your password:");

// if (password.length < 6) {
//   alert("Password must be at least 6 characters long.");
// } else if (!isNaN(password.charAt(0))) {
//   alert("Password should not start with a number.");
// } else if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
//   alert("Password must contain both alphabets and numbers.");
// } else {
//   alert("Password is valid!");
// }

// Q 16

// var university = "University of Karachi";
// var arr = university.split("");

// for (var i = 0; i < arr.length; i++) {
//   document.write(arr[i] + "<br>");
// }

// Q17

// var user = prompt("enter word");

// document.write( "user Input: " + user + "<br />" + "Last Character of input : "  + user.slice(user.length-1));

// Q18

// var str = "The quick brown fox jumps over the lazy dog".toLowerCase();
// var count = (str.match(/the/g) || []).length;

// document.write("Text: " + str + "<br>");
// document.write("There are " + count + " occurrence(s) of word 'the'");



// Chapter 26-30

// Q1


// var userInput = +(prompt("Enter a positive floating integer"));

// var number = Math.round(userInput);
// var number1 = Math.ceil(userInput);
// var number2 = Math.floor(userInput);

// document.write("Number: " + userInput + "<br>");
// document.write("Round off value: " + number+ "<br>");
// document.write("ceil value: " + number1+ "<br>");
// document.write("floor value: " + number2);

// Q2

// var number = +prompt("Enter a negative floating point number:");

// document.write("Number: " + number + "<br>");
// document.write("Round off value: " + Math.round(number) + "<br>");
// document.write("Floor value: " + Math.floor(number) + "<br>");
// document.write("Ceil value: " + Math.ceil(number));

// Q3

// var num = +prompt("Enter a number:");

// document.write("The absolute value of " + num + " is " + Math.abs(num));

// Q4

// var number = Math.random() * 6;
// var dice = number + 1;
// var res = Math.floor(dice);

// document.write(`Random Dice Values: ${res} `);


// Q5

// var toss = Math.round( Math.random());

// if (toss < 0.5) {
//     document.write(toss + "<br>");
//     document.write("Random coin value: Heads");
// } else {
//     document.write(toss + "<br>");
//     document.write("Random coin value: Tails");
// }


// Q6

// var randomNumber = Math.random() * 100 + 1;
// var res = Math.floor(randomNumber);

// document.write("Random Number between 1 and 100: " + res);

// Q7


// var userInput = prompt("Enter your weight (e.g. 50, 50kgs, 50.2kgs, 50.2kilograms):");
// var weight = parseFloat(userInput);

// document.write("The weight of user is " + weight + " in kilograms");


// Q8

// var userInput = parseInt(prompt("Enter Secret Number between 1 to 10: "));
// var number = Math.random() * 10 + 1;

// number = Math.floor(number);

// if (userInput === number) {
//     alert("Congrats You Won")
// }

// else {
//     alert("Try Again the number was "+number)
// }