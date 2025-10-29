//1-write a program that allow user to enter number then print it 

var num0 = window.prompt("enter a number")
alert(num0);

//2-write a program that take number from user then print yes if the number can divide by 3 and otherwise print no

var num = window.prompt('Enter Number')

if (num % 3 == 0 && num % 4 == 0) {
  alert("yes")
}
else {
  alert("no")
}

//3-write a program that allow user to insert 2 integers then print the max

var number1 = window.prompt('Enter first number')
var number2 = window.prompt('Enter second number')

if (number1 > number2) {
  alert(number1)
}
else {
  alert(number2)
}

//4-write a program that allows the user to insert an integer then print negative otherwise print positive

var number3 = window.prompt('Enter number')


if (number3 > 0) {
  alert("positive")
}
else if (number3 < 0) {
  alert("negative")
}
else {
  alert("zero")
}

//5- write a program that take 3 integers from user then print the max element and the min element

var num1 = window.prompt("enter first number")
var num2 = window.prompt("enter second number")
var num3 = window.prompt("enter third number")

if (num1 > num2 && num1 > num3) {
  alert("max =" + num1)
}

else if (num2 > num1 && num2 > num3) {
  alert("max =" + num2)
}
else (num3 > num1 && num3 > num2)
{
  alert("max =" + num3)
}


//6-write a program that allows user to insert integer number then check if a number is integer or even

var num = window.prompt('Enter Number')

if (num % 2 == 0) {
  console.log("the number is even")
}
else {
  console.log("the number is odd")
}

//8- write a program that take character from user then if it is vowel chars (a,e,i,o,u) then print vowel otherwise print constant

var char = window.prompt("Enter character")

if (char == 'a' || char == 'e' || char == 'i' || char == 'o' || char == 'u') {
  alert("vowel")
}
else {
  alert("consonant")
}

//9- write a program that allow user to insert integer then print all numbers between 1 to that's number

var num = (window.prompt("enter number :"));

for (var i = 1; i <= num; i++) {
  alert(i);
}

//10-Write a program that allows userto insert integer then print a multiplication table up to 12.

var num = (window.prompt("enter number :"));
for (var i = 1; i <= 12; i++) {
  alert(num + "*" + i + "=" + (num * i));
}

//11-write a program that allows user to insert number then print all even numbers between 1 to this number

var num = (window.prompt("enter number :"));
for (var i = 1; i <= num; i++) {

  if (i % 2 == 0)
    alert(i);
}

//12-write a program that take two integers then print the power

var num = (window.prompt("enter number :"));
var num = (window.prompt("enter power :"));
var result = 1;

for (var i = 0; i < power i++) {

  result *= num;
}
alert(result)

//12-write a program to enter marks of five subjects and calculate total, average and percentage.

var mark1 = (window.prompt("enter mark 1:"));
var mark2 = (window.prompt("enter mark 2:"));
var mark3 = (window.prompt("enter mark 3:"));
var mark4 = (window.prompt("enter mark 4:"));
var mark5 = (window.prompt("enter mark 5:"));

var total = mark1 + mark2 + mark3 + mark4 + mark5;
var avg = total / 5;
var per = (total / 500) * 100;
alert(total);
alert(avg);
alert(per);

//13-write a program to input month number and print number of days in that month.

var monthNumber = Number(prompt("Enter Month Number :"));

if (monthNumber == 1 || monthNumber == 3 || monthNumber == 5 || monthNumber == 7 || monthNumber == 8 || monthNumber == 10 || monthNumber == 12) {
  alert("31")
}
else if (monthNumber == 2) {
  alert("28 days in a common year and 29 days in leap years");
}
else if (monthNumber == 4 || monthNumber == 6 || monthNumber == 9 || monthNumber == 11) {
  alert("30")
}
else {
  alert("it is not a valid month")
}

//14-write a program to input marks of five subjects , find percentage and grade
var chem = Number(prompt("Enter chem degree"));
var math = Number(prompt("Enter math degree"));
var geo = Number(prompt("Enter geo degree"));
var ar = Number(prompt("Enter ar degree"));
var en = Number(prompt("Enter en degree"));

var total = chem + math + geo + ar + en;
var per = (total / 500) * 100;

if (per >= 90) {
  alert("Grade A")
}
else if (per >= 80) {
  alert("Grade B")
}
else if (per >= 70) {
  alert("Grade C")
}
else if (per >= 60) {
  alert("Grade D")
}
else if (per >= 40) {
  alert("Grade E")
}
else {
  alert("Grade F")
}

//15-write a program to print total number of days in month
var monthhNumber = Number(prompt("Enter a month number"));
switch (monthhNumber) {
  case 1:
  case 3:
  case 5:
  case 7:
  case 8:
  case 10:
    alert("31");
    break;
  case 2:
    alert("28....29")
    break;
  case 4:
  case 6:
    alert("30")
    break;
  default:
    alert("invalid month number");
}

//16-write a program to check whether an alphabet is vowel or consonant

var char = prompt("Enter a character").toLocaleLowerCase();
switch (char) {
  case 'a':
  case 'o':
  case 'i':
  case 'u':
  case 'e':
    alert("vowel");
    break;
  default:
    alert("consonant");

}

//17-write a program to find max between two numbers

var number1 = Number(prompt("Enter number1"));
var number2 = Number(prompt("Enter number2"));
switch (number1 > number2) {
  case true:
    alert("max number1")
    break;
  default:
    alert("max number2")

}

//19-write a program to check wether number is even or odd.

var num = Number(prompt("Enter number"));
switch (num % 2 == 0) {
  case true:
    alert("even")
    break;
  default:
    alert("odd")
}


//20-write a program to create simple calculator

var number1 = Number(prompt("Enter number1"));
var number2 = Number(prompt("Enter number2"));
var sign = prompt("enter a sign")
switch (sign) {
  case '+':
    alert(number1 + number2)
    break;

  case '-':
    alert(number1 - number2)
    break;

  case '*':
    alert(number1 * number2)
    break;

  case '/':
    if (number2 !== 0) {
      alert(number1 / number2)
    }
    else {
      alert("not valid to divide over 0")
    }

    break;

  default:
    alert("invalid sign")

}







