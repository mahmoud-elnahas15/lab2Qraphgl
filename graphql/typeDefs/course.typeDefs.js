const gql = require('graphql-tag');

const typeDefsCourse =gql`
  type Course {
    id: ID!
    title: String!
    code: String!
    credits: Int!
    instructor: String!
    students: [Student!]!
    studentsCount: Int!
  }

  extend type Query {
    getAllCourses: [Course!]!
    getCourseById(id: ID!): Course
  }

  extend type Mutation {
    addCourse(title: String!, code: String!, credits: Int!, instructor: String!): Course!
    updateCourse(id: ID!, title: String, code: String, credits: Int, instructor: String): Course!
    deleteCourse(id: ID!): Boolean!
  }
`;
module.exports = { typeDefsCourse };