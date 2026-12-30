const fs = require('fs');

fs.writeFileSync('students.txt', 'Name: Shatakshi, Roll No: 101, Branch: CSE');

console.log("File created successfully");

let data = fs.readFileSync('students.txt', 'utf8');
console.log("Student Records:");
console.log(data);

fs.appendFileSync('students.txt', '\nName: Srishti, Roll No: 102, Branch: ME');
console.log("New student details added");

data = fs.readFileSync('students.txt', 'utf8');
console.log("Updated Records:");
console.log(data);

fs.writeFileSync('students.txt', 'Name: Sakshi, Roll No: 101, Branch: CSE\nName: Srishti, Roll No: 102, Branch: ME\nName: Rahul, Roll No: 103, Branch: ECE');
console.log("File contents updated");

fs.unlinkSync('students.txt');
console.log("File deleted successfully");