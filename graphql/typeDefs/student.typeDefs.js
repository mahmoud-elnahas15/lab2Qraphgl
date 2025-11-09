const gql = require('graphql-tag');

const typeDefsStudent =gql`
  input UpdateStudentInput {
    name: String
    email: String
    age: Int
    major: String
  }
  type Student {
    id:ID!
    name:String!
    coursesCount: Int!
    email:String!
    age:Int!
    major:String!
    courses:[Course!]!

  }

  extend type Query {
    getAllStudents: [Student!]!
    getStudentById(id: ID!): Student
  }

  extend type Mutation {
    addStudent(name: String!, email: String!, age: Int!, major: String!): Student!
    updateStudent(id: ID!, input: UpdateStudentInput!): Student
    deleteStudent(id: ID!): Boolean!,
    unenrollStudent(studentId: ID!, courseId: ID!): Student,
    enrollStudent(studentId: ID!, courseId: ID!): Student
  }
`;
module.exports = { typeDefsStudent };