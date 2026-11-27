// question one
var userName = prompt("What is your name?");
var userAge = prompt("How old are you?");
var birthYear = 2026 - userAge;

console.log(`Hello ${userName}! You are ${userAge} years old and you were born around ${birthYear}`);

//question two

var egp = Number(prompt("Enter amount in EGP:"));

var usd = (egp / 47.22).toFixed(2);
var eur = (egp / 54.35).toFixed(2);
var gbp = (egp / 61.95).toFixed(2);

console.log(`${egp} EGP = $${usd} USD, €${eur} EUR, £${gbp} GBP`);

//question three

var num = Number(prompt("Enter a number:"));

if (num % 2 === 0) {
  console.log(num + " is an even number");
} else {
  console.log(num + " is an odd number");
}

//question four

var hour = Number(prompt("Enter hour:"));

if (hour >= 0 && hour <= 11) {
  console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
  console.log("Good afternoon!");
} else {
  console.log("Good evening!");
}

//question five

var score1 = Number(prompt("Enter first score:"));
var score2 = Number(prompt("Enter second score:"));
var score3 = Number(prompt("Enter third score:"));

var average = (score1 + score2 + score3) / 3;
var status;

if (average >= 50) {
  status = "Pass";
} else {
  status = "Fail";
}

console.log(`Average: ${average.toFixed(2)}, Status: ${status}`);

//question six

var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));
var operator = prompt("Enter operator (+, -, *, /):");
var result;

switch (operator) {
  case "+":
    result = num1 + num2;
    break;
  case "-":
    result = num1 - num2;
    break;
  case "*":
    result = num1 * num2;
    break;}

//question seven

var num = Number(prompt("Enter a number:"));
var result = "";

for (var i = 1; i <= 10; i++) {
  result += `${num} x ${i} = ${num * i}`;
  if (i < 10) {
    result += "\n";
  }
}

console.log(result);

//question eight

for (var i = 2; i <= 10; i += 2) {
  console.log(i);
}

//question nine

var factorial = 1;

for (var i = 5; i >= 1; i--) {
  factorial *= i;
}

console.log(factorial);

//question ten

var n = 1;

while (n * n <= 50) {
  n++;
}

console.log(n);

//question eleven

var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));

num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;

console.log(`After Swapping: num1=${num1}, num2=${num2}`);

//question tewelve

var age = Number(prompt("Enter your age:"));
var ticketInput = prompt("Do you have a ticket? (yes/no)");
var hasTicket = Boolean(ticketInput && (ticketInput.toLowerCase() === "yes" || ticketInput.toLowerCase() === "true"));
var accessGranted;

if (age >= 18 || hasTicket) {
  accessGranted = true;
} else {
  accessGranted = false;
}

console.log(`Access granted: ${accessGranted}`);

//question thirteen

var a = Number(prompt("Enter first number:"));
var b = Number(prompt("Enter second number:"));
var c = Number(prompt("Enter third number:"));
var largest;

if (a >= b) {
  if (a >= c) {
    largest = a;
  } else {
    largest = c;
  }
} else {
  if (b >= c) {
    largest = b;
  } else {
    largest = c;
  }
}

console.log(`Largest number is: ${largest}`);

//question fourteen

var hours = Number(prompt("Enter hours worked:"));
var rate = Number(prompt("Enter hourly rate:"));

var regularPay = 0;
var overtimePay = 0;

if (hours > 40) {
  regularPay = 40 * rate;
  overtimePay = (hours - 40) * (rate * 1.5);
} else {
  regularPay = hours * rate;
  overtimePay = 0;
}

var totalPay = regularPay + overtimePay;

console.log(`Regular: $${regularPay}, Overtime: $${overtimePay}, Total: $${totalPay}`);

//question fifteen

var weight = Number(prompt("Enter your weight in kg:"));
var height = Number(prompt("Enter your height in meters:"));

var bmi = weight / (height * height);
var category;

if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi < 25) {
  category = "Normal weight";
} else if (bmi < 30) {
  category = "Overweight";
} else {
  category = "Obese";
}

console.log(`BMI: ${bmi.toFixed(2)} - ${category}`);

//question sixteen

var amount = Number(prompt("Enter purchase amount:"));
var tax = amount * 0.10;
var discount = 0;

if (amount > 100) {
  discount = amount * 0.05;
}

var finalPrice = amount + tax - discount;

console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${finalPrice}`);

//question seventeen

var operation = Number(prompt("Enter operation (1: Balance, 2: Withdraw, 3: Deposit):"));
var amount;
var currentBalance;

switch (operation) {
  case 1:
    currentBalance = Number(prompt("Enter current balance:"));
    console.log(`Your balance is: $${currentBalance}`);
    break;
  case 2:
    amount = Number(prompt("Enter amount:"));
    currentBalance = Number(prompt("Enter current balance:"));
    if (amount <= currentBalance) {
      currentBalance -= amount;
      console.log(`Withdrew $${amount}. New balance: $${currentBalance}`);
    } else {
      console.log("Insufficient funds");
    }
    break;
  case 3:
    amount = Number(prompt("Enter amount:"));
    currentBalance = Number(prompt("Enter current balance:"));
    currentBalance += amount;
    console.log(`Deposited $${amount}. New balance: $${currentBalance}`);
    break;
  default:
    console.log("Invalid operation");
}

//question eighteen

var result = "";

for (var i = 1; i <= 100; i++) {
  var output = "";

  if (i % 3 === 0 && i % 5 === 0) {
    output = "FizzBuzz";
  } else if (i % 3 === 0) {
    output = "Fizz";
  } else if (i % 5 === 0) {
    output = "Buzz";
  } else {
    output = i;
  }

  result += output;
  if (i < 100) {
    result += " ";
  }
}

console.log(result);

//question nineteen

var rows = Number(prompt("Enter number of rows:"));
var pattern = "";

for (var i = 1; i <= rows; i++) {
  for (var j = 1; j <= i; j++) {
    pattern += "*";
  }
  if (i < rows) {
    pattern += "\n";
  }
}

console.log(pattern);

//question twenty

var rows = Number(prompt("Enter number of rows:"));
var pattern = "";

for (var i = 1; i <= rows; i++) {
  for (var s = 1; s <= rows - i; s++) {
    pattern += " ";
  }
  for (var j = 1; j <= i; j++) {
    pattern += "*";
  }
  if (i < rows) {
    pattern += "\n";
  }
}

console.log(pattern);