'use strick'

let num = 266219;
const digits = [];

while (num > 0) {
    digits.unshift(num % 10);
    num = Math.floor(num / 10);
}

console.log(digits);

let total = digits[0];

for (var i = 1; i < digits.length; ++i) {
    total *= digits[i];
}

console.log(total);

total = total ** 3;

console.log(total);

let textTotal = total.toString();
console.log(textTotal);

cutTotal = textTotal.slice(0, 2);

console.log(Number(cutTotal));


let totalNew = digits.reduce(function (a, b) {
    return a * b;
});
console.log(totalNew);

let lang = prompt('Вы хотите продолжить на русском языке?', 'ru');

if (lang == 'ru') {
    console.log('понедельник');
    console.log('вторник');
    console.log('среда');
    console.log('четверг');
    console.log('пятница');
    console.log('суббота');
    console.log('воскреснье');
} else if (lang == 'en') {
    console.log('monday');
    console.log('tuesday');
    console.log('wednesday');
    console.log('thursday');
    console.log('friday');
    console.log('saturday');
    console.log('sunday');
} else {
    console.log('Не применимое значение');
}

switch (true) {
    case lang == 'ru':
        console.log('понедельник');
        console.log('вторник');
        console.log('среда');
        console.log('четверг');
        console.log('пятница');
        console.log('суббота');
        console.log('воскреснье');
        break
    case lang == 'en':
        console.log('monday');
        console.log('tuesday');
        console.log('wednesday');
        console.log('thursday');
        console.log('friday');
        console.log('saturday');
        console.log('sunday');
        break
    default:
        console.log('Не применимое значение');
}


const getDayName = (day, lang) => (({
    en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    ru: ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'],
})[lang] || [])

console.log(getDayName([], lang));

let namePerson = prompt('Введите имя сотрудника');

namePerson == 'Артем' ? console.log('директор') :
    namePerson == 'Александр' ? console.log('преподаватель') : console.log('студент');



