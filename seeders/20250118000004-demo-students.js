// seeders/20250118000004-demo-students.js
'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        // Fetch department IDs to associate with students
        const [departments] = await queryInterface.sequelize.query(
            `SELECT id, name FROM departments;`
        );
        const departmentMap = {};
        departments.forEach(dept => {
            departmentMap[dept.name] = dept.id;
        });

        await queryInterface.bulkInsert('students', [
            {
                student_id: 'STU2024013',
                first_name: 'Alice',
                last_name: 'Johnson',
                email: 'alice.j@student.edu',
                phone: '555-1001',
                date_of_birth: '2004-05-15',
                enrollment_date: '2024-08-20',
                major_department_id: departmentMap['Computer Science'],
                gpa: 3.75,
                is_active: true
            },
            {
                student_id: 'STU2024014',
                first_name: 'Bob',
                last_name: 'Smith',
                email: 'bob.s@student.edu',
                phone: '555-1002',
                date_of_birth: '2004-07-22',
                enrollment_date: '2024-08-20',
                major_department_id: departmentMap['Computer Science'],
                gpa: 3.6,
                is_active: true
            },
            {
                student_id: 'STU2024015',
                first_name: 'Cathy',
                last_name: 'Lee',
                email: 'cathy.l@student.edu',
                phone: '555-1003',
                date_of_birth: '2003-11-30',
                enrollment_date: '2024-08-20',
                major_department_id: departmentMap['Mathematics'],
                gpa: 3.9,
                is_active: true
            },
            {
                student_id: 'STU2024016',
                first_name: 'David',
                last_name: 'Kim',
                email: 'david.k@student.edu',
                phone: '555-1004',
                date_of_birth: '2004-02-10',
                enrollment_date: '2024-08-20',
                major_department_id: departmentMap['Mathematics'],
                gpa: 3.4,
                is_active: true
            },
            {
                student_id: 'STU2024017',
                first_name: 'Eva',
                last_name: 'Martinez',
                email: 'eva.m@student.edu',
                phone: '555-1005',
                date_of_birth: '2003-09-25',
                enrollment_date: '2024-08-20',
                major_department_id: departmentMap['Physics'],
                gpa: 3.8,
                is_active: true
            }
        ], {});
    },

    down: async (queryInterface, Sequelize) => {
        await queryInterface.bulkDelete('students', {
            student_id: {
                [Sequelize.Op.in]: [
                    'STU2024013',
                    'STU2024014',
                    'STU2024015',
                    'STU2024016',
                    'STU2024017'
                ]
            }
        }, {});
    }
};