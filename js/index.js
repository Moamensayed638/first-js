

// var userNum = window.prompt("enter your Number");

// if(userNum >=0 )
// {
//     console.log(userNum);
//     console.log("positive");
// }else
// {
//     console.log(userNum);
//     console.log("negative");
// }

// var userNum = window.prompt("enter your Number");
// console.log(userNum);



// var userNum = window.prompt("enter your Number");

// if(userNum % 3 ==0 && userNum % 4 ==0 )
// {

//     console.log(userNum);
//     console.log("yes");
// }else
// {
//     console.log("No");
// }



// var userNum1 = Number(window.prompt("enter your Number1"));
// var userNum2 = Number(window.prompt("enter your Number2"));

// if(userNum1 > userNum2)
// {
//     console.log( "The Number1 =" +userNum1);
//     console.log( "The Number2 =" +userNum2);
//     console.log( "The Max Number" +userNum1);
// }else
// {
//     console.log( "The Number1 =" +userNum1);
//     console.log( "The Number2 =" +userNum2);
//     console.log( "The Max Number =" +userNum2);
// }



// var userNum =Number(window.prompt("enter your Number"));

// if(userNum > 0)
// {
//     console.log(userNum +" = positive");
// }else if(userNum < 0) 
// {
//     console.log(userNum +" = negative");
// }else
// {
//     console.log(userNum +" = Zero");
// }





// var userNum1 = Number(window.prompt("enter your Number1"));
// var userNum2 = Number(window.prompt("enter your Number2"));
// var userNum3 = Number(window.prompt("enter your Number3"));

// if(userNum1 > userNum2 && userNum1 > userNum3)
// {
//     console.log( "The Number1 =" +userNum1);
//     console.log( "The Number2 =" +userNum2);
//     console.log( "The Number3 =" +userNum3);
//     console.log( "The Max Number" +userNum1);
//     if (userNum2 < userNum3) {
//         console.log( "The min Number" +userNum2);
//     }else
//     {
//         console.log( "The min Number" +userNum3);
//     }
// } else if(userNum2> userNum1 && userNum2 > userNum3)
// {
//     console.log( "The Number1 =" +userNum1);
//     console.log( "The Number2 =" +userNum2);
//     console.log( "The Number3 =" +userNum3);
//     console.log( "The Max Number" +userNum2);
//     if (userNum1 < userNum3) 
//     {
//         console.log( "The min Number" +userNum1);
//     }else
//     {
//         console.log( "The min Number" +userNum3);
//     }
// }
// else
// {
//     console.log("The Max Number = " + userNum3);

//     if (userNum1 < userNum2)
//     {
//         console.log("The Min Number = " + userNum1);
//     } else 
//     {
//         console.log("The Min Number = " + userNum2);
//     }
// }





// var userNum = Number(window.prompt("enter your Number"));

// if (userNum % 2 === 0)
// {
//     console.log("The Number is even");
// } else 
// {
//     console.log("The Number is odd");
// }






// var ch =window.prompt("enter your character:");

// if(ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u")
// {
//     console.log(ch +" =vowel");
// }else
// {
//     console.log(ch +" =consonant");
// }





// var num = Number(window.prompt("enter your Number"));

// for (let i = 1 ; i  <=num ; i++ )
// {
//     console.log(i  +" ");
// }





// var num = Number(window.prompt("Enter your Number"));

// for (let i = 1; i <= 12; i++) {
//     console.log(num * i);
// }



// var num = Number(window.prompt("Enter your Number"));

// for (let i = 1; i <= num; i++) {
//     if (i % 2 === 0) {
//         console.log(i);
//     }
// }




// var num = Number(window.prompt("Enter the num number"));
// var exponent = Number(window.prompt("Enter the exponent"));

// var result = 1;

// for (let i = 1; i <= exponent; i++) {
//     result = result * num;
// }

// console.log(num + "^" + exponent + " = " + result);



// var total = 0;
// var subjects  = 5;

// for (let i = 1 ; i <= subjects ; i++) {
//     var marks = Number(window.prompt("Enter Marks of five subjects: " + i));
//     total = total + marks;  
// }

// var average = total / subjects;

// var percentage = (total / (subjects * 100)) * 100;

// console.log("Total Marks = " + total);
// console.log("Average Marks = " + average);
// console.log("Percentage = " + percentage + "%");








// var month = Number(window.prompt("Enter month number (1-12):"));

// if (month === 1 || month === 3 || month === 5 || month === 7 || month === 8 || month === 10 || month === 12) {
//     console.log("Days in Month: 31");
// } 
// else if (month === 4 || month === 6 || month === 9 || month === 11) {
//     console.log("Days in Month: 30");
// } 
// else if (month === 2) {
//     console.log("Days in Month: 28 or 29 (Leap Year)");
// } 
// else {
//     console.log("Invalid month number!");
// }




// var physics = Number(window.prompt("Enter Physics marks:"));
// var chemistry = Number(window.prompt("Enter Chemistry marks:"));
// var biology = Number(window.prompt("Enter Biology marks:"));
// var mathematics = Number(window.prompt("Enter Mathematics marks:"));
// var computer = Number(window.prompt("Enter Computer marks:"));


// var total = physics + chemistry + biology + mathematics + computer;


// var percentage = (total / 500) * 100;


// var grade = "";

// if (percentage >= 90) {
//     grade = "A";
// } else if (percentage >= 80) {
//     grade = "B";
// } else if (percentage >= 70) {
//     grade = "C";
// } else if (percentage >= 60) {
//     grade = "D";
// } else if (percentage >= 40) {
//     grade = "E";
// } else {
//     grade = "F";
// }

// console.log("Total Marks = " + total);
// console.log("Percentage = " + percentage + "%");
// console.log("Grade = " + grade);




// ******************************** Using switch case*******************************



// var month = Number(window.prompt("Enter month number (1-12):"));

// switch (month) {
//     case 1:
//     case 3:
//     case 5:
//     case 7:
//     case 8:
//     case 10:
//     case 12:
//         console.log("Days in Month: 31");
//         break;

//     case 4:
//     case 6:
//     case 9:
//     case 11:
//         console.log("Days in Month: 30");
//         break;

//     case 2:
//         console.log("Days in Month: 28 or 29 (Leap Year)");
//         break;

//     default:
//         console.log("Invalid month number!");
// }







// var ch = window.prompt("Enter a single alphabet:");

// switch (ch) {
//     case "a":
//     case "e":
//     case "i":
//     case "o":
//     case "u":
//         console.log(ch + " is a Vowel");
//         break;

//     default:
//         console.log(ch + " is a Consonant");
// }





// var num1 = Number(window.prompt("Enter first number:"));
// var num2 = Number(window.prompt("Enter second number:"));

// switch (true) {
//     case (num1 > num2):
//         console.log("Maximum = " + num1);
//         break;

//     case (num2 > num1):
//         console.log("Maximum = " + num2);
//         break;

//     default:
//         console.log("Both numbers are equal");
// }



// var num = Number(window.prompt("Enter a number:"));

// switch (true) {
//     case (num % 2 === 0):
//         console.log(num + " is Even");
//         break;
//     default:
//         console.log(num + " is Odd");
// }




// var num = Number(window.prompt("Enter a number:"));

// switch (true) {
//     case (num > 0):
//         console.log(num + " is Positive");
//         break;
//     case (num < 0):
//         console.log(num + " is Negative");
//         break;
//     default:
//         console.log("The number is Zero");
// }



// var num1 = Number(window.prompt("Enter first number:"));
// var num2 = Number(window.prompt("Enter second number:"));
// var operator = window.prompt("Enter operator (+, -, *, /):");

// switch (operator) {
//     case "+":
//         console.log("Result = " + (num1 + num2));
//         break;
//     case "-":
//         console.log("Result = " + (num1 - num2));
//         break;
//     case "*":
//         console.log("Result = " + (num1 * num2));
//         break;
//     case "/":
//         if (num2 !== 0) {
//             console.log("Result = " + (num1 / num2));
//         } else {
//             console.log("Error: Division by zero");
//         }
//         break;
//     default:
//         console.log("Invalid operator!");
// }

