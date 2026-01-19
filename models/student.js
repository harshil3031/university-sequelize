'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize,DataTypes) => {
    class Student extends Model{
        static associate(models){
            // many to one : A student belongs to a single department
            Student.belongsTo(models.Department,{
                foreignKey: 'majorDepartmentId',
                as: 'major'
            });

            // one to many : A student has many enrollments
            Student.hasMany(models.Enrollment,{
                foreignKey: 'studentId',
                as: 'enrollments',
                onDelete: 'CASCADE'
            });

            //many to many : A student belongs to many courses through enrollments
            Student.belongsToMany(models.Course,{
                through: models.Enrollment,
                foreignKey: 'studentId',
                otherKey: 'courseId',
                as: 'courses'
            });

            // one to many : A student has many submissions
            Student.hasMany(models.Submission,{
                foreignKey: 'studentId',
                as: 'submissions',
                onDelete: 'CASCADE'
            });
        }

        // get full name of the student
        getFullName(){
            return `${this.firstName} ${this.lastName}`;
        }

        // calculate age of the student
        getAge(){
            const today = new Date();
            const birthDate = new Date(this.dateOfBirth);
            let age = today.getFullYear() - birthDate.getFullYear();
            const m = today.getMonth() - birthDate.getMonth();
            if(m < 0 || (m === 0 && today.getDate() < birthDate.getDate())){
                age--;
            }
            return age;
        }

        // get enrolled courses count
        async getEnrolledCoursesCount(){
            return await this.countCourses({
                through:{ where:{status: 'enrolled'} }
            });
        }
    }
    Student.init({
        id:{
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        studentId:{
            type: DataTypes.STRING(20),
            unique: true,
            allowNull: false,
            field: 'student_id'
        },
        firstName:{
            type: DataTypes.STRING(50),
            allowNull: false,
            field: 'first_name'
        },
        lastName:{
            type: DataTypes.STRING(50),
            allowNull: false,
            field: 'last_name'
        },
        email:{
            type: DataTypes.STRING(100),
            unique: true,
            allowNull: false,
            validate:{
                isEmail: true
            }
        },
        phone:{
            type: DataTypes.STRING(20),
            allowNull: true
        },
        dateOfBirth:{
            type: DataTypes.DATEONLY,
            allowNull: false,
            field: 'date_of_birth'
        },
        enrollmentDate:{
            type: DataTypes.DATEONLY,
            allowNull: false,
            defaultValue: DataTypes.NOW,
            field: 'enrollment_date'
        },
        majorDepartmentId:{
            type: DataTypes.INTEGER,
            allowNull: true,
            field: 'major_department_id'
        },
        gpa:{
            type: DataTypes.DECIMAL(3,2),
            defaultValue : 0.00,
            validate:{
                min: 0.00,
                max: 4.00
            }
        },
        isActive:{
            type: DataTypes.BOOLEAN,
            defaultValue: true,
            field: 'is_active'
        }
    },{
        sequelize,
        modelName: 'Student',
        tableName: 'students',
        timestamps: false,
        hooks:{
            beforeCreate: (student) => {
                student.email = student.email.toLowerCase();
            },
            beforeValidate: (student) => {
                if(!student.studentId){
                    const year = new Date().getFullYear();
                    const randomNum = Math.floor(1000 + Math.random() * 10000).toString().padStart(4,'0');
                    student.studentId = `STU${year}${randomNum}`;
                }
            }
        }
    });
    return Student;
}