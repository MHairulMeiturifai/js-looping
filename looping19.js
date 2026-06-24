let data = [80, 90, 75, 85];
let i = 0;
let sum = 0;

do {
    sum += data[i];
    i++;
} while (i < data.length);

let rata = sum / data.length;
console.log(`Jumlah: ${sum}`);
console.log(`Rata-rata: ${rata.toFixed(2)}`);