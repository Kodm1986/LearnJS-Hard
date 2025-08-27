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