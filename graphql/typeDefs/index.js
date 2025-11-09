const gql = require('graphql-tag');
const {typeDefsUser}=require('./user.typeDefs.js');
const {typeDefsStudent}=require('./student.typeDefs.js');
const {typeDefsCourse}=require('./course.typeDefs.js');
const rootTypeDefs = gql`
  input ListOptions {
    limit: Int
    offset: Int
    sortBy: String
    sortOrder: String
  }
  type Query {
    _empty: String 
  }
  type Mutation {
    _empty: String 
  }
`;
 const typeDefs = [rootTypeDefs,typeDefsUser, typeDefsStudent, typeDefsCourse];
module.exports = { typeDefs };