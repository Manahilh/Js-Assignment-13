// ===============================================
//       JAVASCRIPT ASSIGNMENT (Q1 - Q13)
// ===============================================


// ------------------ Q1: Add Two Numbers ------------------
document.write("<h2>Q1: Add Two Numbers</h2>");
var num1 = +prompt("Enter first number to add:");
var num2 = +prompt("Enter second number to add:");
var sum = num1 + num2;
document.write("The sum of " + num1 + " and " + num2 + " is " + sum + "<br><hr>");


// ------------------ Q2: Basic Math Operations ------------------
document.write("<h2>Q2: Basic Math Operations</h2>");
var num1 = +prompt("Enter first number:");
var num2 = +prompt("Enter second number:");

var addition = num1 + num2;
var subtraction = num1 - num2;
var multiplication = num1 * num2;
var division = num1 / num2;
var modulus = num1 % num2;

document.write("Addition: " + addition + "<br>");
document.write("Subtraction: " + subtraction + "<br>");
document.write("Multiplication: " + multiplication + "<br>");
document.write("Division: " + division + "<br>");
document.write("Modulus: " + modulus + "<br><hr>");


// ------------------ Q3: Variable Manipulation ------------------
document.write("<h2>Q3: Variable Manipulation</h2>");
var number;
document.write("Value after variable declaration is: " + number + "<br>");

number = 5;
document.write("Initial value: " + number + "<br>");

number++;
document.write("Value after increment is: " + number + "<br>");

number += 7;
document.write("Value after addition is: " + number + "<br>");

number--;
document.write("Value after decrement is: " + number + "<br>");

var remainder = number % 3;
document.write("The remainder is: " + remainder + "<br><hr>");


// ------------------ Q4: Movie Ticket Cost ------------------
document.write("<h2>Q4: Movie Ticket Cost</h2>");
var ticketPrice = 600;
var totalCost = ticketPrice * 5;
document.write("Cost of one movie ticket is " + ticketPrice + " PKR<br>");
document.write("Cost of buying 5 tickets is " + totalCost + " PKR<br><hr>");


// ------------------ Q5: Multiplication Table ------------------
document.write("<h2>Q5: Multiplication Table</h2>");
var tableNum = +prompt("Enter a number to display its multiplication table:");
document.write("<h3>Multiplication Table of " + tableNum + "</h3>");
for (var i = 1; i <= 10; i++) {
  document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
}
document.write("<hr>");


// ------------------ Q6: Temperature Converter ------------------
document.write("<h2>Q6: Temperature Converter</h2>");
var celsius = 25;
var fahrenheit = (celsius * 9/5) + 32;
document.write(celsius + "°C is " + fahrenheit + "°F<br>");

var fahren = 70;
var cels = (fahren - 32) * 5/9;
document.write(fahren + "°F is " + cels.toFixed(2) + "°C<br><hr>");


// ------------------ Q7: Shopping Cart ------------------
document.write("<h2>Q7: Shopping Cart</h2>");
var priceItem1 = 650;
var priceItem2 = 100;
var quantityItem1 = 3;
var quantityItem2 = 7;
var shippingCharges = 100;
var totalCost = (priceItem1 * quantityItem1) + (priceItem2 * quantityItem2) + shippingCharges;

document.write("Price of item 1 is " + priceItem1 + " PKR<br>");
document.write("Quantity of item 1 is " + quantityItem1 + "<br>");
document.write("Price of item 2 is " + priceItem2 + " PKR<br>");
document.write("Quantity of item 2 is " + quantityItem2 + "<br>");
document.write("Shipping Charges: " + shippingCharges + " PKR<br><br>");
document.write("<b>Total cost of your order is " + totalCost + " PKR</b><br><hr>");


// ------------------ Q8: Percentage Calculator ------------------
document.write("<h2>Q8: Percentage Calculator</h2>");
var totalMarks = 500;
var marksObtained = 420;
var percentage = (marksObtained / totalMarks) * 100;
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + marksObtained + "<br>");
document.write("Percentage: " + percentage + "%<br><hr>");


// ------------------ Q9: Currency Converter ------------------
document.write("<h2>Q9: Currency Converter (USD + SAR → PKR)</h2>");
var totalPKR = (10 * 104.80) + (25 * 28);
document.write("Total Currency in PKR: " + totalPKR + "<br><hr>");


// ------------------ Q10: Arithmetic Expression ------------------
document.write("<h2>Q10: Arithmetic Operations</h2>");
var number = 10;
var result = ((number + 5) * 10) / 2;
document.write("Initial Number: " + number + "<br>");
document.write("Result after ((num + 5) * 10) / 2 = " + result + "<br><hr>");


// ------------------ Q11: Age Calculator ------------------
document.write("<h2>Q11: Age Calculator</h2>");
var currentYear = 2025;
var birthYear = 2004;
var age1 = currentYear - birthYear;
var age2 = age1 - 1;
document.write("Current Year: " + currentYear + "<br>");
document.write("Birth Year: " + birthYear + "<br>");
document.write("They are either " + age2 + " or " + age1 + " years old.<br><hr>");


// ------------------ Q12: The Geometrizer ------------------
document.write("<h2>Q12: The Geometrizer</h2>");
var radius = 20;
var pi = 3.142;
var circumference = 2 * pi * radius;
var area = pi * radius * radius;
document.write("Radius of Circle: " + radius + "<br>");
document.write("The circumference is " + circumference + "<br>");
document.write("The area is " + area + "<br><hr>");


// ------------------ Q13: The Lifetime Supply Calculator ------------------
document.write("<h2>Q13: The Lifetime Supply Calculator</h2>");
var favoriteSnack = "Chips";
var currentAge = 20;
var maxAge = 80;
var perDay = 2;
var totalNeeded = (maxAge - currentAge) * 365 * perDay;

document.write("Favorite Snack: " + favoriteSnack + "<br>");
document.write("Current Age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount per day: " + perDay + "<br>");
document.write("You will need " + totalNeeded + " " + favoriteSnack +
" to last you until the ripe old age of " + maxAge + ".");
