

const Student = require('../../Model/studentSchema.js');
const Course = require('../../Model/courseSchema.js');
const { authGuard } = require('../../utils/auth.js');
const mongoose = require('mongoose');


const applyListOptions = (query, filter, options) => {
  const mongoFilter = {};
  if (filter) {
    if (filter.major) mongoFilter.major = filter.major;
    if (filter.nameContains) mongoFilter.name = { $regex: filter.nameContains, $options: 'i' };
    if (filter.emailContains) mongoFilter.email = { $regex: filter.emailContains, $options: 'i' };
    if (filter.minAge || filter.maxAge) {
      mongoFilter.age = {};
      if (filter.minAge) mongoFilter.age.$gte = filter.minAge;
      if (filter.maxAge) mongoFilter.age.$lte = filter.maxAge;
    }
  }
  query.find(mongoFilter);

  const sort = {};
  if (options && options.sortBy) {
    sort[options.sortBy] = options.sortOrder === 'DESC' ? -1 : 1;
  } else {
    sort.name = 1;
  }
  query.sort(sort);

  const offset = (options && options.offset) || 0;
  const limit = (options && options.limit) ? Math.min(options.limit, 50) : 10; // Default 10, Max 50
  query.skip(offset).limit(limit);

  return query;
};


 const studentResolvers = {
  Query: {
    getAllStudents: (parent, { filter, options }) => {
      const query = Student.find();
      return applyListOptions(query, filter, options);
    },
    getStudentById: (parent, { id }) => Student.findById(id),
  },

  Mutation: {
    // Part 4
    addStudent: async (parent, { name, email, age, major }, context) => {
      authGuard(context); 
      const newStudent = new Student({ name, email, age, major });
      await newStudent.save(); 
      return newStudent;
    },
    
 
    updateStudent: async (parent, { id, input }, context) => {
      authGuard(context);
      return Student.findByIdAndUpdate(id, input, {
        new: true,
        runValidators: true,
      });
    },

    deleteStudent: async (parent, { id }, context) => {
      authGuard(context); // Part 0: Guarded
      const student = await Student.findByIdAndDelete(id);
      if (!student) return false;

     
      await Course.updateMany(
        { _id: { $in: student.courses } }, 
        { $pull: { students: student._id } } 
      );
      return true;
    },

  
    enrollStudent: async (parent, { studentId, courseId }, context) => {
      authGuard(context); // Part 0: Guarded

      const student = await Student.findByIdAndUpdate(
        studentId,
        { $addToSet: { courses: courseId } },
        { new: true }
      );
      await Course.findByIdAndUpdate(
        courseId,
        { $addToSet: { students: studentId } }
      );
      return student;
    },
    

    unenrollStudent: async (parent, { studentId, courseId }, context) => {
      authGuard(context); // Part 0: Guarded

    
      const student = await Student.findByIdAndUpdate(
        studentId,
        { $pull: { courses: courseId } },
        { new: true }
      );
      await Course.findByIdAndUpdate(
        courseId,
        { $pull: { students: studentId } }
      );
      return student;
    },
  },

  Student: {
    courses: (parentStudent) => {
   
      return Course.find({ _id: { $in: parentStudent.courses } });
    },
    coursesCount: (parentStudent) => {
     
      return parentStudent.courses.length;
    },
  },
};

module.exports = { studentResolvers };