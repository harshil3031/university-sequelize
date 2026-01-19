// use different different scenarios to test models

const {Sequelize, Op} = require('sequelize');
const db = require('../models');

// Scenario 1: Find all students in a specific department
async function findStudentsInDepartment(departmentName) {
    console.log(`Finding students in department: ${departmentName}`);
    const students = await db.Student.findAll({
        include: [{
            model: db.Department,
            as: 'major',
            where: { name: departmentName }
        }]
    });
    return students;
}

findStudentsInDepartment('Mathematics').then(students => {
    students.forEach(student => {
        console.log(`Student: ${student.getFullName()}`);
    });
});