const daftarMinuman = ["Teh", "Kopi", "Mineral"];

daftarMinuman[0] = "Es Jeruk";
daftarMinuman.splice(1, 1, "Jus");
daftarMinuman.unshift("Es Teh");

console.log(daftarMinuman);

function jumlahBertahap(akhir) {
    if (akhir < 0) {
        return 0;
    }

    let total = 0;
    for (let angka = 1; angka <= akhir; angka++) {
        total += angka;
    }
    return total;
}

function jumlahDenganRumus(akhir) {
    if (akhir < 0) {
        return 0;
    }

    return (akhir * (akhir + 1)) / 2;
}

const batas = Number(process.argv[2] ?? 65546);

console.log(jumlahBertahap(batas));
console.log(`Hasil penjumlahan dari 1 hingga ${batas} adalah: ${jumlahDenganRumus(batas)}`);