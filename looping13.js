let n = 5;

for (let i = 1; i <= n; i++) {
    let baris = "";
    let jumlah = i <= 4 ? i : 7;
    
    for (let j = 1; j <= jumlah; j++) {
        baris += "*";
    }
    console.log(baris);
}

for (let i = n-1; i >= 1; i--) {
    let baris = "";
    for (let j = 1; j <= i; j++) {
        baris += "*";
    }
    console.log(baris);
}