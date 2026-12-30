const express = require('express');

const app = express();

// Middleware to read JSON data
app.use(express.json());

// Array to store employee records
let employees = [
    { id: 1, name: "Shruti", age: 55, department: "AIML" },
    { id: 2, name: "Suhani", age: 21, department: "HR" },
    { id: 3, name: "Raunak", age: 38, department: "Management" }
];

// 1. GET - Display all employees
app.get('/employees', (req, res) => {
    res.json(employees);
});

// 2. POST - Add a new employee
app.post('/employees', (req, res) => {
    const newEmployee = req.body;

    employees.push(newEmployee);

    res.status(201).json({
        message: "Employee added successfully",
        employee: newEmployee
    });
});

// 3. PUT - Update employee using ID
app.put('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (employee) {
        employee.name = req.body.name;
        employee.age = req.body.age;
        employee.department = req.body.department;

        res.json({
            message: "Employee updated successfully",
            employee: employee
        });
    } else {
        res.status(404).json({
            message: "Employee not found"
        });
    }
});

// 4. DELETE - Remove employee using ID
app.delete('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = employees.findIndex(emp => emp.id === id);

    if (index !== -1) {
        employees.splice(index, 1);

        res.json({
            message: "Employee deleted successfully"
        });
    } else {
        res.status(404).json({
            message: "Employee not found"
        });
    }
});

// Start the server
app.listen(8000, () => {
    console.log("Server running on port 8000");
});