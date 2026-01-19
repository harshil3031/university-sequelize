'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Course extends Model {
        static associate(models) {
            // many-to-one course belongs to department
            Course.belongsTo(models.Department,{
                foreignKey : 'department_id',
                as : 'department'
            });

            // many to one cource taught by instructor
            Course.hasMany(models.Instructor,{
                foreignKey : 'instroctor_id',
                as : 'instructor'
            });

            // One-to-Many: Course has many Enrollments
            Course.hasMany(models.Enrollment, {
                foreignKey: 'course_id',
                as: 'enrollments',
                onDelete: 'CASCADE'
            });

            // Many-to-Many: Course has many Students through Enrollments
            Course.belongsToMany(models.Student, {
                through: models.Enrollment,
                foreignKey: 'course_id',
                otherKey: 'student_id',
                as: 'students'
            });

            // One-to-Many: Course has many Assignments
            Course.hasMany(models.Assignment, {
                foreignKey: 'course_id',
                as: 'assignments',
                onDelete: 'CASCADE'
            });
        }

        // get enrolled student count
        async getEnrolledCount(){
            const Enrollment = sequelize.models.Enrollment;
            return await Enrollment.count({
                where: { 
                courseId: this.id,
                status: 'enrolled'
                }
            });
        }

        // Check if course is full
        async isFull() {
            const count = await this.getEnrolledCount();
            return count >= this.maxStudents;
        }

        // Get average grade
        async getAverageGrade() {
            const Enrollment = sequelize.models.Enrollment;
            const result = await Enrollment.findOne({
                where: { courseId: this.id, gradePoints: { [sequelize.Sequelize.Op.ne]: null } },
                attributes: [[sequelize.fn('AVG', sequelize.col('grade_points')), 'avgGrade']]
            });
            return result ? parseFloat(result.dataValues.avgGrade) : 0;
        }
    }
    Course.init({
        id:{
            type : DataTypes.INTEGER,
            primaryKey : true,
            autoIncrement : true
        },
        code: {
            type: DataTypes.STRING(10),
            allowNull: false,
            unique: true,
            validate: {
                is: /^[A-Z]{2,4}\d{3,4}$/i
            }
        },
        title: {
            type: DataTypes.STRING(200),
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        credits: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1,
                max: 6
            }
        },
        department_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'department_id'
        },
        instructor_id: {
            type: DataTypes.INTEGER,
            allowNull: true,
            field: 'instructor_id'
        },
        maxStudents: {
            type: DataTypes.INTEGER,
            defaultValue: 30,
            field: 'max_students',
            validate: {
                min: 1
            }
        },
        semester: {
            type: DataTypes.STRING(20),
            allowNull: true,
            validate: {
                isIn: [['Fall', 'Spring', 'Summer']]
            }
        },
        year: {
            type: DataTypes.INTEGER,
            allowNull: true,
            validate: {
                min: 2020
            }
        }
    },{
        sequelize,
        modelName: 'Course',
        tableName: 'courses',
        timestamps: false,
        hooks: {
            beforeSave: (course) => {
                course.code = course.code.toUpperCase();
            }
        }
    });

  return Course;
};