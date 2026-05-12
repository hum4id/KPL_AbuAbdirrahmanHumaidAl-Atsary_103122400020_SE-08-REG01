/**
 * @param {number} angka Nilai yang akan dicek
 * @returns {string|number} Hasil FizzBuzz atau angka asli
 */
function zzzzOrNum(angka) {
    if (typeof angka !== "number") {
        throw new Error("Input harus berupa angka");
    }

    if (angka % 3 === 0 && angka % 5 === 0) {
        return "FizzBuzz";
    }

    if (angka % 3 === 0) {
        return "Fizz";
    }

    if (angka % 5 === 0) {
        return "Buzz";
    }

    return angka;
}

/**
 * @param {number[]} daftarAngka Deretan bilangan bulat
 * @returns {(string|number)[]} Deretan hasil FizzBuzz
 */
function fizzBuzz(daftarAngka) {
    if (!Array.isArray(daftarAngka)) {
        throw new Error("Input harus berupa Array");
    }

    return daftarAngka.map((angka) => zzzzOrNum(angka));
}

module.exports = {
    fizzBuzz,
    zzzzOrNum,
};