let sum = 0;
let teks = "";
for (let i = 1; i <= 5; i += 2) {
    sum += i;
    teks += i;
    if (i < 5) teks += "+";
}
console.log(teks + " = " + sum);