const {Sequelize, Op} = require('sequelize');
const db = require('../models');

// Scenario 4 : Advanced Query
async function AdvancedQueries() {
    try {
    // find 1 :Find all courses in Fall 2024 with instructor info
        const fallcourses = await db.Course.findAll({
            where: {
                semester: 'Fall',
                year: 2024
            },
            include: [{
                model: db.Instructor,
                as: 'instructor',
                attributes: ['firstName', 'lastName', 'email']
            }, {
                model: db.Department,
                as: 'department',
                attributes: ['name', 'building']
            }],
            order: [['code', 'ASC']]
        });
        console.log('Courses in Fall 2024:');
        fallcourses.forEach(course => {
            console.log(`Course: ${course.code} - ${course.title}, Instructor: ${course.instructor.getFullName()}, Department: ${course.department.name}`);
        });

    // find 2 : Find all active instructors with salary > 70000
        const highPaidInstructors = await db.Instructor.findAll({
            where: {
                isActive: true,
                salary: {
                    [Op.gt]: 70000
                }
            },
            include: [{
                model: db.Department,
                as: 'department',
                attributes: ['name']
            }],
            order: [['salary', 'DESC']]
        });
        console.log('Active Instructors with salary > 70000:');
        highPaidInstructors.forEach(instr => {
            console.log(`Instructor: ${instr.getFullName()}, Salary: ${instr.salary}, Department: ${instr.department.name}`);
        });

    // find 3 : Find all students with GPA >= 3.5 enrolled in 'Computer Science' department
        const csStudents = await db.Student.findAll({
            where: {
                gpa: {
                    [Op.gte]: 3.5
                }
            },
            include: [{
                model: db.Department,
                as: 'major',
                where: { name: 'Computer Science' }
            }],
            order: [['gpa', 'DESC']]
        });
        console.log("Students with GPA >= 3.5 in Computer Science Department:");
        csStudents.forEach(student => {
            console.log(`Student: ${student.getFullName()}, GPA: ${student.gpa}`);
        });

        // find 4 : Find departments with budget between 500000 and 1000000
        const departmentsInBudget = await db.Department.findByBudgetRange(500000, 1000000);
        console.log("Departments with budget between 500000 and 1000000:");
        departmentsInBudget.forEach(dept => {
            console.log(`Department: ${dept.name}, Budget: ${dept.budget}`);
        });

        // find 5 : For each department, get count of active courses
        const allDepartments = await db.Department.findAll();
        console.log("Active course count per department:");
        for (const dept of allDepartments) {
            const activeCourseCount = await dept.getActiveCourseCount();
            console.log(`Department: ${dept.name}, Active Courses: ${activeCourseCount}`);
        }

        // find 6 : For each department, get total number of instructors and avg salary
        console.log("Instructor count and average salary per department:");
        const departments = await db.Department.findAll({
            include: [{
                model: db.Instructor,
                as: 'instructors',
                attributes: []
            }],
            attributes: [
                'name',
                [Sequelize.fn('COUNT', Sequelize.col('instructors.id')), 'instructorCount'],
                [Sequelize.fn('AVG', Sequelize.col('instructors.salary')), 'avgSalary']
            ],
            group: ['Department.id']
        });
        departments.forEach(dept => {
            console.log(`Department: ${dept.name}, Instructor Count: ${dept.get('instructorCount')}, Average Salary: ${parseFloat(dept.get('avgSalary')).toFixed(2)}`);
        });

    } catch (error) {
        console.error("Error in Advanced Queries:", error);
    }


}
AdvancedQueries();