// verify all associations are correct

const { Department,
    Instructor,
    Course,
    Student,
    Enrollment,
    Assignment,
    Submission,
    sequelize
} = require('./models');

// Function to verify associations
async function verify() {
    
    //console.log('Connection has been established successfully.');
    const dept = await Department.findOne({
       include: [
            { model: Instructor, as: 'instructors' },
            { model: Course, as: 'courses' },
            { model: Student, as: 'students' }
        ]
    });
    console.log(JSON.stringify(dept, null, 2));
}

verify()