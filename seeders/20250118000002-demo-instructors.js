// seeders/20250118000002-demo-instructors.js
'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        // Fetch department IDs to associate with instructors
        const [departments] = await queryInterface.sequelize.query(
            `SELECT id, name FROM departments;`
        );
        console.log(departments);
        const departmentMap = {};
        departments.forEach(dept => {
            departmentMap[dept.name] = dept.id;
        });

        await queryInterface.bulkInsert('instructors', [
            {
                first_name: 'Alice',
                last_name: 'Smith',
                email: 'alice.smith@university.edu',
                phone: '555-0101',
                department_id: departmentMap['Cybersecurity'],
                salary: 75000.00,
                hire_date: '2020-08-15',
                is_active: true
            },
            {
                first_name: 'Bob',
                last_name: 'Johnson',
                email: 'bob.johnson@university.edu',
                phone: '555-0202',
                department_id: departmentMap['Data Science'],
                salary: 80000.00,
                hire_date: '2019-05-22',
                is_active: true
            },
            {
                first_name: 'Carol',
                last_name: 'Williams',
                email: 'carol.williams@university.edu',
                phone: '555-0303',
                department_id: departmentMap['Software Engineering'],
                salary: 78000.00,
                hire_date: '2021-01-10',
                is_active: true
            },
            {
                first_name: 'David',
                last_name: 'Brown',
                email: 'david.brown@university.edu',
                phone: '555-0404',
                department_id: departmentMap['Artificial Intelligence'],
                salary: 85000.00,
                hire_date: '2018-11-05',
                is_active: true
            },
            {
                first_name: 'Eva',
                last_name: 'Davis',
                email: 'eva.davis@university.edu',  
                phone: '555-0505',
                department_id: departmentMap['Human-Computer Interaction'],
                salary: 72000.00,
                hire_date: '2022-03-18',
                is_active: true
            }
        ], {});
    },
    
    down: async (queryInterface, Sequelize) => {
        await queryInterface.bulkDelete('instructors', null, {});
    }
};