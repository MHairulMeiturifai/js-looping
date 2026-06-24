let i = 1;
do {
    let baris = "";
    let spasi = 5 - i;
    for (let s = 1; s <= spasi; s++) baris += " ";
    for (let j = 1; j <= i; j++) baris += "*";
    console.log(baris);
    i++;
} while (i <= 5);