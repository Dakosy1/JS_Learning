// function dayRate(ratePerHour) {
//     return ratePerHour * 8
// }

// console.log(dayRate(89))

// function daysInBudget(budget, ratePerHour){
//     return Math.floor(budget / dayRate(ratePerHour))
// }

// console.log(daysInBudget(20000, 89))

// export function priceWithMonthlyDiscount(ratePerHour, numDays, discount) {
//     const day = dayRate(ratePerHour)
//     const fullMoth = Math.floor(numDays / 22)
//     const restDays = numDays % 22
//     return Math.ceil((fullMoth * day * 22 * (1 - discount)) + (restDays * day))
// //   return Math.ceil(dayRate(ratePerHour) * numDays * (1 - discount))
// }


// console.log(priceWithMonthlyDiscount(89, 230, 0.42))



export function dailyIncome(ratePerHour){
    return ratePerHour * 8
}

console.log(dailyIncome(100))


export function daysYouCanWork(budget, ratePerHour){
    return Math.floor(budget / dailyIncome(ratePerHour))
}

console.log(daysYouCanWork(5000, 100))

export function monthlyIncome(ratePerHour){
    const fullMonth = 22
    return dailyIncome(ratePerHour) * fullMonth
}

console.log(monthlyIncome(50))


export function incomeWithBonus(ratePerHour, days){
    const normal = Math.floor(days * dailyIncome(ratePerHour));
    const bonus = 0.1;
    if (days > 20){
        return Math.floor(normal + (normal * bonus))
    }
    return normal;
}

console.log(incomeWithBonus(50, 22))
console.log(incomeWithBonus(50, 15))

export function checkMath(a, b){
    return a % b;
}

console.log(checkMath(2, 3))

export function projectCost(ratePerHour, numDays, discount){
    const day = dailyIncome(ratePerHour);
    const fullMonths = Math.floor(numDays / 22);
    const remainingDays = numDays % 22;
    
    const priceForMonth = fullMonths * 22 * day * (1 - discount)
    const priceForRemainingDays = remainingDays * day

    return Math.ceil(priceForMonth + priceForRemainingDays);
}

console.log(projectCost(50, 25, 0.2)) 
