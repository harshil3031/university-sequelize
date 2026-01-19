'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Enrollment extends Model {
        static associate(models) {
            // many to one : An enrollment belongs to a single student
            Enrollment.belongsTo(models.Student, {
                foreignKey: 'studentId',
                as: 'student'
            });

            // many to one : An enrollment belongs to a single course
            Enrollment.belongsTo(models.Course, {
                foreignKey: 'courseId',
                as: 'course'
            });
        }

        //convert letter grade to grade point
        static gradeToPoint(grade) {
            const gradePoints = {
                'A+': 4.0, 'A': 4.0, 'A-': 3.7,
                'B+': 3.3, 'B': 3.0, 'B-': 2.7,
                'C+': 2.3, 'C': 2.0, 'C-': 1.7,
                'D+': 1.3, 'D': 1.0, 'D-': 0.7,
                'F': 0.0
            };
            return gradePoints[grade] || null;
        }

        //check if passing grade
        isPassing(){
            return this.gradePoints >= 2.0; // C or above
        }
    }

    Enrollment.init({
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        studentId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'student_id'
        },
        courseId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'course_id'
        },
        enrollmentDate: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
            field: 'enrollment_date'
        },
        grade: {
            type: DataTypes.STRING(2),
            allowNull: true,
            validate: {
                isIn: [['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'D-', 'F', null]]
            }
        },
        gradePoints: {
            type: DataTypes.DECIMAL(3,2),
            allowNull: true,
            field: 'grade_points'
        },
        attendancePercentage: {
            type: DataTypes.DECIMAL(5,2),
            allowNull: true,
            field: 'attendance_percentage',
            validate: {
                min: 0.00,
                max: 100.00
            }
        },
        status: {
            type: DataTypes.STRING(20),
            allowNull: false,
            defaultValue: 'enrolled',
            validate: {
                isIn: [['enrolled', 'completed', 'dropped']]
            }
        }
    }, {
        sequelize,
        modelName: 'Enrollment',
        tableName: 'enrollments',
        timestamps: false,
        hooks: {
            beforeSave: (enrollment) => {
                if(enrollment.changed('grade') && enrollment.grade) {
                    enrollment.gradePoints = Enrollment.gradeToPoint(enrollment.grade);
                }
            },
            afterUpdate: async (enrollment, options) => {
                if(enrollment.changed('gradePoints') && enrollment.status === 'completed') {
                    const Student = sequelize.models.Student;
                    const student = await Student.findByPk(enrollment.studentId,{
                        transaction: options.transaction
                    });
                    if(student) {
                        const enrollments = await Enrollment.findAll({
                            where: {
                                studentId: student.id,
                                status: 'completed',
                                gradePoints: { [sequelize.Sequelize.Op.ne]: null }
                            },
                            transaction: options.transaction
                        });
                        if(enrollments.length > 0) {
                            const totalPoints = enrollments.reduce((sum, e) => sum + parseFloat(e.gradePoints), 0);
                            student.gpa = (totalPoints / enrollments.length).toFixed(2);
                            await student.save({ transaction: options.transaction });
                        }
                    }
                }
            }
        }
    });

    return Enrollment;

        }