let n = 8;
let header = " * ";
for (let i = 1; i <= n; i++) header += i + " ";
console.log(header);

for (let i = 1; i <= n; i++) {
    let baris = i + " ";
    for (let j = 1; j <= n; j++) {
        baris += (i*j) + " ";
    }
    console.log(baris);
}