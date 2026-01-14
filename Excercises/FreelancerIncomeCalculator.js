// 📌 Что программа должна уметь

// Фрилансер вводит:
//   💵 почасовую ставку
//   ⏱ часы за каждый день недели

// Программа:
//  считает доход за каждый день
//  считает общий доход за неделю
//  пишет оценку недели:
//     плохо / нормально / отлично


function dailyIncome (stavka, hours) {
    return stavka * hours;
}

function weeklyIncome (stavka, hoursArray) {
    let total = 0

    for (let hours of hoursArray) {
        total += dailyIncome(stavka, hours)
    }

    return total
}

function weekMessage(totalIncome) {
    if (totalIncome < 500) {
        return '❌ Плохая неделя';
    } else if (totalIncome <= 1000) {
        return '🙂 Нормальная неделя';
    } else {
        return '🔥 Отличная неделя';
    }
}


function freelancerReport(stavka, hoursArray) {
    const totalIncome = weeklyIncome(stavka, hoursArray);
    const message = weekMessage(totalIncome);

    return {
        stavka,
        daysWorked: hoursArray.length,
        totalIncome,
        message
    };
}



const hoursPerWeek = [8, 7, 9, 6, 8];
const result = freelancerReport(25, hoursPerWeek);

console.log(`
💼 Отчёт фрилансера
------------------
Ставка: ${result.stavka}$/час
Дней отработано: ${result.daysWorked}
💰 Доход за неделю: ${result.totalIncome}$
📊 Оценка: ${result.message}
`);
