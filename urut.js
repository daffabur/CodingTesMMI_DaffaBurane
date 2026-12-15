const readline = require("readline");

const angkaSoal = [1, 12, 8, 9, 4, 2, 3, 5, 7, 6, 10, 11];

console.log("=== Versi 1: Angka sesuai soal ===");
console.log("Nilai yang akan diurutkan : " + angkaSoal.join(", "));

angkaSoal.sort((a, b) => a - b);

console.log("Hasil pengurutan          : " + angkaSoal.join(", "));
console.log("");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("=== Versi 2: Angka dari input ===");

rl.question("Masukkan angka (pisahkan dengan koma): ", (jawaban) => {
  const angkaInput = jawaban.split(",").map(Number);

  console.log("Nilai yang akan diurutkan : " + angkaInput.join(", "));

  angkaInput.sort((a, b) => a - b);

  console.log("Hasil pengurutan          : " + angkaInput.join(", "));

  rl.close();
});