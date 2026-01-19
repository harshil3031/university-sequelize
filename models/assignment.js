'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Assignment extends Model {
        static associate(models) {
            // many to one : An assignment belongs to a single course
            Assignment.belongsTo(models.Course, {
                foreignKey: 'courseId',
                as: 'course'
            });

            // one to many : An assignment has many submissions
            Assignment.hasMany(models.Submission, {
                foreignKey: 'assignmentId',
                as: 'submissions',
                onDelete: 'CASCADE'
            });
        }

        // check if the assignment is overdue
        isOverdue() {
            const now = new Date();
            return now > this.dueDate;
        }

        // get submission rate
        async getSubmissionRate(){
            const Course = sequelize.models.Course;
            const Submission = sequelize.models.Submission;

            const course = await Course.findByPk(this.courseId, {
                include: ['enrollments']
            });

            const submissionsCount = await Submission.count({
                where: {
                    assignmentId: this.id
                }
            });

            const totalEnrollments = course.enrollments.filter(e => e.status === 'enrolled').length;

            return totalEnrollments > 0 ? (submissionsCount / totalEnrollments * 100).toFixed(2) : 0;
        }
    }

    Assignment.init({
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        courseId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'course_id'
        },
        title: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        totalPoints: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'total_points',
            validate: {
                min: 1
            }
        },
        dueDate: {
            type: DataTypes.DATE,
            allowNull: false,
            field: 'due_date'
        },
        assignmentType: {
            type: DataTypes.STRING(50),
            allowNull: true,
            field: 'assignment_type',
            validate: {
                isIn: [['homework', 'project', 'exam', 'quiz', 'lab', null]]
            }
        }
    }, {
        sequelize,
        modelName: 'Assignment',
        tableName: 'assignments',
        timestamps: false,
    });
    
    return Assignment;
        }