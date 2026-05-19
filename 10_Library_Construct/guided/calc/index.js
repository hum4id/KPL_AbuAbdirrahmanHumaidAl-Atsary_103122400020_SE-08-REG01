import { persamaanSatu, persamaanDua, pertidaksamaan } from "persamaan";

const hasilSatu = persamaanSatu("3x", 12);
const hasilDua = persamaanDua("x", -8, 10);
const hasilTiga = pertidaksamaan("-2x", 10, 8, "<=");

console.log(hasilSatu);
console.log(hasilDua);
console.log(hasilTiga);