calculate = function(num1, operator, num2) {
    switch (operator) {
        case "+":
            return num1 + num2;
        case "-":
            return num1 - num2;
        case "*":
            return num1 * num2;
        case "/":
            return num1 / num2;
        default:
            return 'Invalid operator. Please use: "+", "-", "*", or "/"';
    }
};
randomNumber = function() {
    return Math.floor(Math.random() * 100) +1;
};
randomOperator = function() {
    const operators = ["+", "-", "*", "/"];
    return operators[Math.floor(Math.random() * operators.length)];
};
randomGoodbye = function() {
    const goodbyes = ["Stay grindin", "Keep hustlin", "Dont stop believin", "Later bruv", "Peace out", "See ya later alligator", "In a while crocodile"];
    return goodbyes[Math.floor(Math.random() * goodbyes.length)];
};
randomWin = function() {
    const wins = ["You lucky today!", "Treat yourself!", "You won :o", '!!!JACKPOT!!!', 'howre you so good?!'];
    return wins[Math.floor(Math.random() * wins.length)];
};
luckyNumber = function(){
    return Math.floor(Math.random() * 5)+1; 
};
lottery = function() {
    if (lotteryNumber == luckyNumber()) {
        return randomWin();
    }
    else {
        return randomGoodbye();
    }
};


//Put your numbers, operator, and Lottery number between 1 and 5!
let num1 = 10;
let num2 = 6;
let operator = "+";
let lotteryNumber = "4";
//


console.log("Your calculation: " + num1 + " " + operator + " " + num2 + " = " +calculate(num1, operator, num2));
let A = randomNumber();
let B = randomNumber();
let X = randomOperator();
console.log("Random number time!");
console.log(A + " " + X + " " + B + " = " + calculate(A, X, B));
console.log("Your lottery number: " + lotteryNumber + " | Lucky number: " + luckyNumber() + " | " + lottery());
