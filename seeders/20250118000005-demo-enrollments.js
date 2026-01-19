//seeder/20250118000005-demo-enrollments.js
'use strict';

const enrollment = require("../models/enrollment");

module.exports = {
    up: async (queryInterface, Sequelize) => {
        // Fetch student IDs
        const [students] = await queryInterface.sequelize.query(
            `SELECT id, first_name, last_name, email FROM students;`
        );
        const studentMap = {};
        students.forEach(student => {
            studentMap[`${student.first_name} ${student.last_name} ${student.email}`] = student.id;
        });

        // Fetch course IDs
        const [courses] = await queryInterface.sequelize.query(
            `SELECT id, code FROM courses;`
        );
        const courseMap = {};
        courses.forEach(course => {
            courseMap[course.code] = course.id;
        });

        await queryInterface.bulkInsert('enrollments', [
            {
                student_id: studentMap['Alice Johnson alice.j@student.edu'],
                course_id: courseMap['SE101'],
                enrollment_date: '2024-08-25',
                grade : 'A',
                grade_points: 4.0,
                attendance_percentage: 95.0,
                status: 'completed'
            },
            {
                student_id: studentMap['Bob Smith bob.s@student.edu'],
                course_id: courseMap['SE101'],
                enrollment_date: '2024-08-25',
                grade : 'B+',
                grade_points: 3.3,
                attendance_percentage: 88.0,
                status: 'completed'
            },
            {
                student_id: studentMap['Cathy Lee cathy.l@student.edu'],
                course_id: courseMap['DS101'],
                enrollment_date: '2024-08-25',
                grade : null,
                grade_points: null,
                attendance_percentage: null,
                status: 'enrolled'
            },
            {
                student_id: studentMap['David Kim david.k@student.edu'],
                course_id: courseMap['DS101'],
                enrollment_date: '2024-08-25',
                grade : null,
                grade_points: null,
                attendance_percentage: null,
                status: 'enrolled'
            }
        ]);
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.bulkDelete('enrollments', null, {});
    }
};