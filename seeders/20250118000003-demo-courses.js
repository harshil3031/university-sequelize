// seeders/20250118000003-demo-courses.js
'use strict';

const { QueryInterface } = require("sequelize");

module.exports = {
    up: async (QueryInterface, Sequelize) => {
        // Fetch department IDs to associate with courses
        const [departments] = await QueryInterface.sequelize.query(
            `SELECT id, name FROM departments;`
        );
        const departmentMap = {};
        departments.forEach(dept => {
            departmentMap[dept.name] = dept.id;
        });

        const [instructors] = await QueryInterface.sequelize.query(
            `SELECT id, first_name, last_name, email FROM instructors;`
        );
        const instructorMap = {};
        instructors.forEach(instructor => {
            instructorMap[`${instructor.first_name} ${instructor.last_name} ${instructor.email}`] = instructor.id;
        });

        await QueryInterface.bulkInsert('courses', [
            {
                code:'SE101',
                title: 'Introduction to Software Engineering',
                description: 'Basics of software development lifecycle and methodologies.',
                credits: 3,
                department_id: departmentMap['Software Engineering'],
                instructor_id: instructorMap['Carol Williams carol.williams@university.edu'],
                max_students: 40,
                semester: 'Fall',
                year: 2024
            },
            {
                code:'SE201',
                title: 'Software Design Patterns',
                description: 'Study of common design patterns in software engineering.',
                credits: 3,
                department_id: departmentMap['Software Engineering'],
                instructor_id: instructorMap['Carol Williams carol.williams@university.edu'],
                max_students: 35,
                semester: 'Spring',
                year: 2025
            },
            {
                code:'SE301',
                title: 'Software Testing and Quality Assurance',
                description: 'Techniques and tools for software testing and ensuring quality.',
                credits: 3,
                department_id: departmentMap['Software Engineering'],
                instructor_id: instructorMap['Alice Smith alice.smith@university.edu'],
                max_students: 30,
                semester: 'Fall',
                year: 2024
            },
            {
                code:'DS101',
                title: 'Introduction to Data Science',
                description: 'Fundamentals of data science, including data analysis and visualization.',
                credits: 3,
                department_id: departmentMap['Data Science'],
                instructor_id: instructorMap['Bob Johnson bob.johnson@university.edu'],
                max_students: 50,
                semester: 'Fall',
                year: 2024
            },
            {
                code:'DS201',
                title: 'Machine Learning Basics',
                description: 'Introduction to machine learning algorithms and applications.',
                credits: 3,
                department_id: departmentMap['Data Science'],
                instructor_id: instructorMap['David Brown david.brown@university.edu'],
                max_students: 40,
                semester: 'Spring',
                year: 2025
            }
        ], {});
    },
    
    down: async (QueryInterface, Sequelize) => {
        await QueryInterface.bulkDelete('courses', null, {});
    }
};