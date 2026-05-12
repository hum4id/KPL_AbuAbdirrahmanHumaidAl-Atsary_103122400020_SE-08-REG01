const fizzBuzz = require("./tm");
const assert = require("assert");

function jalankanTes(label, input, expected) {
    assert.strictEqual(fizzBuzz(input), expected, `${label} gagal`);
    console.log(`✅ ${label} lolos`);
}

try {
    jalankanTes("Kasus 1", [8, 9, 32, 75, 84], "Fizz 9 Fizz 75 FizzBuzz");
    jalankanTes("Kasus 2", [1, 68, 83, 91, 97], "1, Fizz, 83, Buzz, 97");
    jalankanTes("Kasus 3", [-2, -1, 0, 1, 2], "Fizz, -1, FizzBuzz, 1, Fizz");
    jalankanTes("Kasus 4", [-16], "Fizz");
    jalankanTes("Kasus 5", "Nol", "Input tidak valid");
    jalankanTes("Kasus 6", 1, "Input tidak valid");
    jalankanTes("Kasus 7", [2, 2, 7, 7, 14], "Fizz Fizz Buzz Buzz FizzBuzz");
} catch (error) {
    console.error(`❌ Gagal: ${error}`);
}