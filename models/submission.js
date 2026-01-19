'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Submission extends Model {
        static associate(models) {
            // many to one : A submission belongs to a single student
            Submission.belongsTo(models.Student, {
                foreignKey: 'studentId',
                as: 'student'
            });

            // many to one : A submission belongs to a single assignment
            Submission.belongsTo(models.Assignment, {
                foreignKey: 'assignmentId',
                as: 'assignment'
            });
        }

        //get percentage score
        async getPercentageScore() {
            const assignment = await this.getAssignment();
            return (this.pointsEarned / assignment.totalPoints * 100).toFixed(2);
        }

        // check if passing
        async isPassing() {
            const percentage = await this.getPercentageScore();
            return percentage >= 60; // passing if 60% or above
        }
    }

    Submission.init({
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        assignmentId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'assignment_id'
        },
        studentId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'student_id'
        },
        submissionDate: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
            field: 'submission_date'
        },
        pointsEarned: {
            type: DataTypes.DECIMAL(5,2),
            allowNull: false,
            field: 'points_earned'
        },
        feedback: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        isLate: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
            field: 'is_late'
        }
    }, {
        sequelize,
        modelName: 'Submission',
        tableName: 'submissions',
        timestamps: false,
        hooks: {
            beforeCreate: async(submission) => {
                const Assignment = sequelize.models.Assignment;
                const assignment = await Assignment.findByPk(submission.assignmentId);
                if(assignment){
                    submission.isLate = submission.submissionDate > assignment.dueDate;
                }
            }
        }
    });

    return Submission;
};