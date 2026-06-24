let i = 2;
let sum = 0;
let teks = "";
while (i <= 10) {
    sum += i;
    teks += i;
    if (i < 10) teks += "+";
    i += 2;
}
console.log(teks + " = " + sum);