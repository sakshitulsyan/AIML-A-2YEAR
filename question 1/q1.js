const std = require('events');

const A = new std();

A.on('studentRegistered', (name, roll_no) => {
    console.log(`Welcome to class ${name}`);
    console.log(`Your roll no is ${roll_no}`);
});

A.on('studentLogout', () => {
    console.log('Student has logged out successfully');
});

A.emit('studentRegistered', 'Sakshi', 101);

A.emit('studentLogout');