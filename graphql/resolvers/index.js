
const { merge } = require('lodash');
const { userResolvers } = require('./userResolver.js');
const { studentResolvers } = require('./studentResolvers.js');
const { courseResolvers } = require('./coursResolvers.js');

 const resolvers = merge(
  userResolvers,
  studentResolvers,
  courseResolvers
);
module.exports = { resolvers };