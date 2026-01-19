const {Sequelize, Op} = require('sequelize');
const db = require('../models');

// Scenario 2: Find all courses taught by instructors in a specific department
async function findCoursesByDepartmentInstructors(departmentName) {
    console.log(`Finding courses taught by instructors in department: ${departmentName}`);
    const courses = await db.Course.findAll({
        include: [{
            model: db.Instructor,
            as: 'instructor',
            include: [{
                model: db.Department,
                as: 'department',
                where: { name: departmentName },
                required: false
            }]
        }]
    });
    return courses;
}

findCoursesByDepartmentInstructors('Computer Science').then(courses => {
    courses.forEach(course => {
        console.log(`Course: ${course.title}, Instructor: ${course.instructor.getFullName()}`);
    });
});