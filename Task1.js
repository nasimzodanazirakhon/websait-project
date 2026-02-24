//Challange 1
console.log("5" + 5);
console.log("5" - 5);
console.log("5" * "2");
console.log("10" / 2);
console.log(5 + true);
console.log("10" - true);
console.log("5" + true);
console.log(5 + null);
console.log(5 + undefined);

//Challange 2
console.log(+("200")+ 50);
console.log("25"+ " years old");
console.log(Boolean("false"));
console.log("10" - true);

//Challange3
const Celsius=(Number(prompt("Enter number in Celsius:")));
const Fahrenheit = (Celsius*9/5)+32;

console.log(Celsius);
console.log(Fahrenheit);

//Challange4
let Budget=(Number(prompt('Enter your budget:')));

const Expence1 = (Number(prompt('Enter first expence:')))
const Expence2 = (Number(prompt('Enter second expence:')))
const Expence3 = (Number(prompt('Enter third expence:')))

Budget = Budget-Expence1-Expence2-Expence3;

console.log("Budget:", Budget.toFixed(2));
if (Budget<0) {
    console.log("You have overspent!")
}