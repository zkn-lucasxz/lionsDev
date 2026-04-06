const hobbies = [];

const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Digite seu primeiro hobby: ', (hobby1) => {
  rl.question('Digite seu segundo hobby: ', (hobby2) => {
    
    hobbies.push(hobby1);
    hobbies.push(hobby2);

    console.log("\nSua lista de hobbies:");
    hobbies.forEach((item, index) => {
      console.log((index + 1) + ". " + item);
    });

    rl.close();
  });
});
