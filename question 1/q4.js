const fs = require('fs');

fs.writeFileSync('notice.txt', 'College Notice: All students are informed that classes will start at 9 AM.');

console.log("Notice file created successfully");

let data = fs.readFileSync('notice.txt', 'utf8');
console.log("College Notice:");
console.log(data);

fs.appendFileSync('notice.txt', '\nInstruction: All students must carry their ID cards.');

console.log("Additional instruction added");

data = fs.readFileSync('notice.txt', 'utf8');
console.log("Updated Notice:");
console.log(data);