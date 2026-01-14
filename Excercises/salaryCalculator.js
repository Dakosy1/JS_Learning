// принимает почасовую ставку
// принимает количество отработанных часов
// считает:
//      💰 заработок за день
//      🟡 сообщение: мало / нормально / много заработал

function dailyIncome(stavka, hours) {
    const income  = stavka * hours;
    return income;
}


function dailyIncomeMessage(income) {
    let message = 
        income < 50 ? 'мало заработал' :
        income >= 50 && income <= 150 ? 'нормально заработал' :
        'отлично заработал';

    return message;
}

function salaryCalculator(stavka, hours) {
    const income = dailyIncome(stavka, hours);
    const message = dailyIncomeMessage(income);
    
    return { income, message };

} 



const result = salaryCalculator(25, 8);
console.log(`Заработок за день: ${result.income}$. - ${result.message}.`);