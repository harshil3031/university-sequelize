// index js file for Sequelize models

const { Sequelize, DataTypes } = require('sequelize');
const config = require('../config/config.json').development;

const sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    config
);

const Department = require('./department')(sequelize,DataTypes)
const Instructor = require('./instructor')(sequelize,DataTypes)
const Course = require('./course')(sequelize,DataTypes)
const Student = require('./student')(sequelize,DataTypes)
const Enrollment = require('./enrollment')(sequelize,DataTypes)
const Assignment = require('./assignment')(sequelize,DataTypes)
const Submission = require('./submission')(sequelize,DataTypes)

// Define associations
Department.hasMany(Instructor, { foreignKey: 'department_id', as: 'instructors' });
Instructor.belongsTo(Department, { foreignKey: 'department_id', as: 'department' });

Department.hasMany(Course, { foreignKey: 'department_id', as: 'courses' });
Course.belongsTo(Department, { foreignKey: 'department_id', as: 'department' });

Department.hasMany(Student, { foreignKey: 'major_department_id', as: 'students' });
Student.belongsTo(Department, { foreignKey: 'major_department_id', as: 'major' });

Instructor.hasMany(Course, { foreignKey: 'instructor_id', as: 'courses' });
Course.belongsTo(Instructor, { foreignKey: 'instructor_id', as: 'instructor' });

Student.belongsToMany(Course, { through: Enrollment, foreignKey: 'student_id', otherKey: 'course_id', as: 'courses' });
Course.belongsToMany(Student, { through: Enrollment, foreignKey: 'course_id', otherKey: 'student_id', as: 'students' });

Course.hasMany(Assignment, { foreignKey: 'course_id', as: 'assignments' });
Assignment.belongsTo(Course, { foreignKey: 'course_id', as: 'course' });

Assignment.hasMany(Submission, { foreignKey: 'assignment_id', as: 'submissions' });
Submission.belongsTo(Assignment, { foreignKey: 'assignment_id', as: 'assignment' });

Student.hasMany(Submission, { foreignKey: 'student_id', as: 'submissions' });
Submission.belongsTo(Student, { foreignKey: 'student_id', as: 'student' });

module.exports = {
    sequelize,
    Sequelize,
    Department,
    Instructor,
    Course,
    Student,
    Enrollment,
    Assignment,
    Submission
};