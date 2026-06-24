let i = 1;
do {
    let baris = "";
    let j = 1;
    do {
        baris += "*";
        j++;
    } while (j <= i);
    console.log(baris);
    i++;
} while (i <= 5);