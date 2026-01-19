const {Sequelize, Op} = require('sequelize');
const db = require('../models');

// Scenario 3 : Basic CRUD operations for all models at once with transactions
async function performCRUDOperations() {
    const t = await db.sequelize.transaction();
    try {
        // Create a new department
        const newDepartment = await db.Department.create({
            name: 'Fine Arts',
            building: 'Arts Building',
            budget: 300000,
            headName: 'Dr. Alice Smith',
            createdAt: new Date()
        }, { transaction: t });
        console.log(`Created Department: ${newDepartment.name}`);

        // Create a new instructor in that department
        const newInstructor = await db.Instructor.create({
            firstName: 'John',
            lastName: 'Snow',
            email: 'john.snow@university.edu',
            phone: '555-1234',
            department_id: newDepartment.id,
            salary: 60000,
            hireDate: new Date(),
            isActive: true
        }, { transaction: t });
        console.log(`Created Instructor: ${newInstructor.firstName} ${newInstructor.lastName}`);

        // Create a new course in that department
        const newCourse = await db.Course.create({
            code: 'ART101',
            title: 'Advanced Painting',
            description: 'An advanced course on painting techniques.',
            credits: 3,
            department_id: newDepartment.id,
            instructor_id: newInstructor.id,
            maxStudents: 25,
            semester : 'Fall',
            year : 2025
        }, { transaction: t });
        console.log(`Created Course: ${newCourse.title}`);

        // Create a new student in that department
        const newStudent = await db.Student.create({
            firstName: 'Will',
            lastName: 'Byers',
            email: 'will.byers@university.edu',
            phone: '555-5678',
            dateOfBirth: new Date('2003-03-15'),
            enrollmentDate: new Date('2021-09-01'),
            majorDepartmentId: newDepartment.id,
            gpa: 3.6,
            isActive: true
        }, { transaction: t });
        console.log(`Created Student: ${newStudent.firstName} ${newStudent.lastName}`);

        // Create a new enrollment for the student in the course
        const newEnrollment = await db.Enrollment.create({
            studentId: newStudent.id,
            courseId: newCourse.id,
            enrollmentDate: new Date(),
            grade: null,
            gradePoints: null,
            attendencePercentage: null,
            status: 'enrolled'
        }, { transaction: t });
        
        await t.commit();
        console.log(`Created Enrollment for Student ${newStudent.firstName} in Course ${newCourse.name}`);
    } catch (error) {
        await t.rollback();
        console.error('Error performing CRUD operations:', error);
    }
}
performCRUDOperations();