// seeders/20250118000001-demo-departments.js
'use strict';
const { Model } = require('sequelize');

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.bulkInsert('departments', [
            {
                name : 'Software Engineering',
                building : 'Innovation Block',
                budget : 550000.00,
                head_name : 'Dr. Grace Hopper',
                created_at: new Date()
            },
            {
                name : 'Data Science',
                building : 'Data Tower',
                budget : 600000.00,
                head_name : 'Dr. Andrew Ng',
                created_at: new Date()
            },
            {
                name : 'Cybersecurity',
                building : 'Security Hall',
                budget : 450000.00,
                head_name : 'Dr. Kevin Mitnick',
                created_at: new Date()
            },
            {
                name : 'Artificial Intelligence',
                building : 'AI Center',
                budget : 700000.00,
                head_name : 'Dr. Fei-Fei Li',
                created_at: new Date()
            },
            {
                name : 'Human-Computer Interaction',
                building : 'UX Building',
                budget : 300000.00,
                head_name : 'Dr. Don Norman',
                created_at: new Date()
            },
            {
                name : 'Computer Networks',
                building : 'Network Hub',
                budget : 400000.00,
                head_name : 'Dr. Radia Perlman',
                created_at: new Date()
            },
            {
                name : 'Database Systems',
                building : 'Data Center',
                budget : 350000.00,
                head_name : 'Dr. Michael Stonebraker',
                created_at: new Date()
            },
            {
                name : 'Operating Systems',
                building : 'OS Building',
                budget : 380000.00,
                head_name : 'Dr. Linus Torvalds',
                created_at: new Date()
            }
        ], {});
    },
    down: async (queryInterface, Sequelize) => {
        await queryInterface.bulkDelete('Departments', null, {});
    }
}

