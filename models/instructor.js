'use strict';

const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Instructor extends Model {
        static associate(models) {
            // many to one : instructor belongs to department
            Instructor.belongsTo(models.Department, {
                foreignKey: 'department_id',
                as: 'department'
            });

            // one to many : instructor has many courses
            Instructor.hasMany(models.Course, {
                foreignKey: 'instructor_id',
                as: 'courses',
                onDelete: 'SET NULL',
            });
        }

        // instance method to get full name of instructor
        getFullName() {
            return `${this.firstName} ${this.lastName}`;
        }

        // calucate years of service
        getYearsOfService() {
            const now = new Date();
            const hire = new Date(this.hireDate);
            return Math.floor((now - hire) / (1000 * 60 * 60 * 24 * 365.25));
        }
    }
    Instructor.init({
        id : {
            type : DataTypes.INTEGER,
            primaryKey : true,
            autoIncrement : true
        },
        firstName : {
            type : DataTypes.STRING(50),
            allowNull : false,
            field : 'first_name'
        },
        lastName : {
            type : DataTypes.STRING(50),
            allowNull : false,
            field : 'last_name'
        },
        email : {
            type : DataTypes.STRING(100),
            allowNull : false,
            unique : true,
            validate : {
                isEmail : true
            }
        },
        phone : {
            type : DataTypes.STRING(20),
            allowNull : true
        },
        department_id : {
            type : DataTypes.INTEGER,
            allowNull : false
        },
        salary : {
            type : DataTypes.DECIMAL(10,2),
            allowNull : false,
            validate : {
                min : 0.01
            }
        },
        hireDate : {
            type : DataTypes.DATEONLY,
            allowNull : false,
            field : 'hire_date'
        },
        isActive : {
            type : DataTypes.BOOLEAN,
            allowNull : false,
            defaultValue : true,
            field : 'is_active'
        }
    },{
        sequelize,
        modelName : 'Instructor',
        tableName : 'instructors',
        timestamps : false,
        hooks : {
            beforeCreate : (instructor) => {
                instructor.email = instructor.email.toLowerCase();
            },
            afterUpdate : async(instructor,options) => {
                if(instructor.changed('salary')) {
                    console.log(`Instructor ${instructor.getFullName()}'s salary updated to ${instructor.salary}`);
                }
            }
        }
    });
    return Instructor;
};