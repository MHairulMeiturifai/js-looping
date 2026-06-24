let i = 1;
let sum = 0;
let teks = "";
while (i <= 5) {
    sum += i;
    teks += i;
    if (i < 5) teks += "+";
    i++;
}
console.log(teks + " = " + sum);