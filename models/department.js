'use strict';

const { Model, Sequelize , Op} = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Department extends Model {
        static associate(models) {
            // one to many : department has many instructors
            Department.hasMany(models.Instructor, {
                foreignKey: 'department_id',
                as: 'instructors',
                onDelete: 'RESTRICT',
            });

            // one to many : department has many courses
            Department.hasMany(models.Course, {
                foreignKey: 'department_id',
                as: 'courses',
                onDelete: 'RESTRICT',
            });

            // one to many : department has many students
            Department.hasMany(models.Student, {
                foreignKey: 'major_department_id',
                as: 'students',
                onDelete: 'RESTRICT',
            });    
        }
        // where object instance use and where class method use 
        // object instance use when you have specific record for example department instance
        // class method use when you want to query the model itself for example Department model 
        // instance method to get active courses in the department
        async getActiveCourseCount() {
            const Course = sequelize.models.Course;
            return await Course.count({
                where: {
                    department_id: this.id
                }
            });
        }

        // class method to find departments budget
        static async findByBudgetRange(min, max) {
            return await this.findAll({
                where: {
                    budget: {
                        [Op.between] : [min, max]
                    }
                }
            });
        }
    }
    
    Department.init({
        id : {
            type : DataTypes.INTEGER,
            primaryKey : true,
            autoIncrement : true
        },
        name : {
            type : DataTypes.STRING(100),
            allowNull : false,
            unique : true,
            validate :{
                notEmpty : true,
                len : [2,100]
            }
        },
        building : {
            type : DataTypes.STRING(50),
            allowNull : false
        },
        budget : {
            type : DataTypes.DECIMAL(15,2),
            allowNull : false,
            validate : {
                min : 0.01,
                isDecimal : true
            }
        },
        headName : {
            type : DataTypes.STRING(100),
            allowNull : true,
            field : 'head_name'
        },
        createdAt : {
            type : DataTypes.DATE,
            allowNull : false,
            defaultValue : DataTypes.NOW,
            field : 'created_at'
        }
    },{
        sequelize,
        modelName : 'Department',
        tableName : 'departments',
        timestamps : false,
        hooks : {
            beforeCreate : (department) => {
                console.log(`Creating department: ${department.name}`);
            },
            afterCreate : (department) => {
                console.log(`Created department with ID: ${department.id}`);
            }
        }
    }
    );
    
    return Department;
}