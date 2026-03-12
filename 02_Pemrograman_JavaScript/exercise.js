/* let list_minuman = ["coffee", "tea", "juice"];
console.log(list_minuman);

list_minuman[0] = "milk";
list_minuman[1] = "water";
console.log(list_minuman);

list_minuman.unshift("soda");
console.log(list_minuman);
 */

function sum(n) {
    let total = 0;
    for (let i = 1; i <= n; i++) {
        total += i;
    }
    return total;
}
let hasil = sum(5);
console.log(hasil);
hasil = sum(50);
console.log(hasil);
hasil = sum(65546);
console.log(hasil);
hasil = sum(2);
console.log(hasil);
//atau
let sum2 = (n) => {
    let total = 0; 
    for (let i = 1; i <= n; i++) {
        total += i;
    }
    return total;
}

hasil = sum2(5);
console.log(hasil);
hasil = sum2(50);
console.log(hasil);
hasil = sum2(65546);
console.log(hasil);
hasil = sum2(2);
console.log(hasil);