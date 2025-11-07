// ------------------ Q1 ------------------
document.write("<h3>Q1: Arithmetic Result</h3>");

var a;
document.write("Value after variable declaration is: " + a + "<br>");

a = 5;
document.write("Initial value: " + a + "<br>");

a++;
document.write("Value after increment is: " + a + "<br>");

a = a + 7;
document.write("Value after addition is: " + a + "<br>");

a--;
document.write("Value after decrement is: " + a + "<br>");

var remainder = a % 3;
document.write("The remainder is: " + remainder + "<br><br>");


// ------------------ Q2 ------------------
document.write("<h3>Q2: Increment/Decrement Explanation</h3>");

var a = 2, b = 1;
var result = --a - --b + ++b + b--;

document.write("a is " + a + "<br>");
document.write("b is " + b + "<br>");
document.write("result is " + result + "<br><br>");

// Explanation step-by-step
document.write("<b>Step-by-Step Explanation:</b><br>");
document.write("--a = 1<br>");
document.write("--a - --b = 1 - 0 = 1<br>");
document.write("--a - --b + ++b = 1 - 0 + 1 = 2<br>");
document.write("--a - --b + ++b + b-- = 1 - 0 + 1 + 1 = 3<br><br>");


// ------------------ Q3 ------------------
document.write("<h3>Q3: Greet the User</h3>");

var userName = prompt("Enter your name:");
document.write("Hello, " + userName + "! Welcome to our website.<br><br>");


// ------------------ Q5 ------------------
document.write("<h3>Q5: Multiplication Table</h3>");

var number = +prompt("Enter a number to show its multiplication table:", 5);

document.write("<h4>Multiplication Table of " + number + "</h4>");
for (var i = 1; i <= 10; i++) {
  document.write(number + " x " + i + " = " + (number * i) + "<br>");
}
document.write("<br>");


// ------------------ Q6 ------------------
document.write("<h3>Q6: Subject Marks Table</h3>");

var subject1 = prompt("Enter first subject name:");
var subject2 = prompt("Enter second subject name:");
var subject3 = prompt("Enter third subject name:");

var totalMarksEach = 100;

var marks1 = +prompt("Enter obtained marks for " + subject1 + ":");
var marks2 = +prompt("Enter obtained marks for " + subject2 + ":");
var marks3 = +prompt("Enter obtained marks for " + subject3 + ":");

var totalObtained = marks1 + marks2 + marks3;
var totalMarks = totalMarksEach * 3;
var percentage = (totalObtained / totalMarks) * 100;

// Display result as a table
document.write("<table border='1' cellspacing='0' cellpadding='8'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
document.write("<tr><td>" + subject1 + "</td><td>" + totalMarksEach + "</td><td>" + marks1 + "</td><td>" + (marks1 / totalMarksEach * 100) + "%</td></tr>");
document.write("<tr><td>" + subject2 + "</td><td>" + totalMarksEach + "</td><td>" + marks2 + "</td><td>" + (marks2 / totalMarksEach * 100) + "%</td></tr>");
document.write("<tr><td>" + subject3 + "</td><td>" + totalMarksEach + "</td><td>" + marks3 + "</td><td>" + (marks3 / totalMarksEach * 100) + "%</td></tr>");
document.write("<tr><th>Total</th><th>" + totalMarks + "</th><th>" + totalObtained + "</th><th>" + percentage.toFixed(2) + "%</th></tr>");
document.write("</table>");
