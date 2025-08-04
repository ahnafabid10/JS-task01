/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here

var rate = 5/100;

var i = startingSalary * (1 + rate )**experience;
console.log(i.toFixed(2));