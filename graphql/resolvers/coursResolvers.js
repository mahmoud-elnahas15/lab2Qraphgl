
const Course = require('../../Model/courseSchema.js');
const Student = require('../../Model/studentSchema.js');
const { authGuard } = require('../../utils/auth.js');

const applyCourseListOptions = (query, filter, options) => {
    const mongoFilter = {};
    query.find(mongoFilter);
    return query;
}

 const courseResolvers = {
  Query: {
    getAllCourses: (parent, { filter, options }) => {
        const query = Course.find();
        return applyCourseListOptions(query, filter, options); 
    },
    getCourseById: (parent, { id }) => Course.findById(id),
  },

  Mutation: {
    addCourse: (parent, args, context) => {
      authGuard(context); 
      const newCourse = new Course(args);
      return newCourse.save();
    },
    updateCourse: (parent, { id, input }, context) => {
      authGuard(context);
      return Course.findByIdAndUpdate(id, input, { new: true, runValidators: true });
    },
    deleteCourse: async (parent, { id }, context) => {
      authGuard(context); 
      const course = await Course.findByIdAndDelete(id);
      if (!course) return false;

    
      await Student.updateMany(
        { _id: { $in: course.students } },
        { $pull: { courses: course._id } }
      );
      return true;
    },
  },
  
  Course: {
    students: (parentCourse) => {
      return Student.find({ _id: { $in: parentCourse.students } });
    },
    studentsCount: (parentCourse) => {
      return parentCourse.students.length;
    },
  },
};

module.exports = { courseResolvers };