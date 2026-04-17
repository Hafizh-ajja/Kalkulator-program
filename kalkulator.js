const readline = require('readline');

// membuat objek readline interface input dan output
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function hitung (ekspresi){

    ekspresi = ekspresi.trim();

    const pola = /^(-?\d+\.?\d*)\s*([\+\-\*\/\%])\s*(-?\d+\.?\d*)$/;;
    const cocok = ekspresi.match(pola) 

    if (!cocok) {
        return "Format salah. contoh 10 + 5"
    }

    const a = parseFloat(cocok[1]) ;

    const op = cocok[2];

    const b = parseFloat(cocok[3])
    
    switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/':
            if (b===0) return "Error, pembagian tidak dapat dibagi dengan nol"
            return a / b;
        case '%': return a % b;
    }


};

function tampilkanBantuan(){
    console.log('');
  console.log('Operator yang didukung:');
  console.log('  +   penjumlahan');
  console.log('  -   pengurangan');
  console.log('  *   perkalian');
  console.log('  /   pembagian');
  console.log('  %   sisa bagi (modulus)');
  console.log('');
  console.log('Contoh: 10 + 5   atau   20 * 3.5');
  console.log('Ketik "keluar" untuk berhenti.');
  console.log('');
}

function tanya(){
    rl.question('>>', (input) => {

        input = input.trim();

        if (input === 'keluar' || input == 'exit' || input === 'q'){
        console.log("sampai jumpaaa.....")
        rl.close()
        return;

        }

        if (input === 'bantuan' || input === 'help'){
            tanya();
            return;
        }

        const hasil = hitung(input);

        console.log(' =' + hasil);
        console.log('')

        tanya();

    })
}

console.log("========================");
console.log("WELCOME TO MY CALCULATOR");
console.log("========================");

tampilkanBantuan();
tanya();