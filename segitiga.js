const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Masukkan jumlah baris: ", (jawaban) => {
  const n = parseInt(jawaban);

  for (let i = 1; i <= n; i++) {
    let baris = "";

    for (let j = 1; j <= n - i; j++) {
      baris += "  ";
    }

    for (let k = 1; k <= i; k++) {
      baris += "* ";
    }

    console.log(baris);
  }

  rl.close();
});