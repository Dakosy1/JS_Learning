// Excercise 1: Create a function that takes a name and age as parameters and returns a greeting message.
function greet(name, age) {
    return `hi, my name is ${name} and I am ${age} years old.`;
}

const greeting = greet('Nurdaulet', 21);
console.log(greeting);


// Excercise 2: Create a function that takes an array of numbers and returns the sum of two numbers.
function sumOfTwoNumbers(numbers) {
    if (numbers.length < 2) {
        return "Array must contain at least two numbers.";
    }

    return numbers[0] + numbers[1];
}

const numbersArray = [5, 10, 15];
const sum = sumOfTwoNumbers(numbersArray);
console.log(sum);


// Excercise 3
let user = {
    name: "Nurdaulet",
    age: 21,
    email: "ndauletkhan2004@mail.ru",
    isActive: true
}

function showUserInfo(user) {
    return user.email;
}


const email = showUserInfo(user);
console.log(email);
