let num = 266219;
const digits = [];

while (num > 0) {
    digits.unshift(num % 10);
    num = Math.floor(num / 10);
}

console.log(digits);

var total = digits[0];

for (var i = 1; i < digits.length; ++i) {
    total *= digits[i];
}

console.log(total);




