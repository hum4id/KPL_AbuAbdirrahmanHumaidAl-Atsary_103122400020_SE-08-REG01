const minumanFavorit = ["Teh", "Kopi", "Mineral"];

minumanFavorit[0] = "Es Jeruk";
minumanFavorit.splice(1, 1, "Jus");
minumanFavorit.unshift("Es Teh");

console.log(minumanFavorit);

function jumlahHingga(akhir) {
    if (akhir < 0) {
        return 0;
    }

    return Array.from({ length: akhir }, (_, index) => index + 1).reduce(
        (total, nilai) => total + nilai,
        0,
    );
}

const batas = Number(process.argv[2] ?? 65546);

console.log(jumlahHingga(batas));
console.log(`Total penjumlahan dari 1 sampai ${batas} adalah: ${(batas < 0 ? 0 : (batas * (batas + 1)) / 2)}`);