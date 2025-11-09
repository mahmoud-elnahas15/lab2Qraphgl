const express = require('express');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

 require('dotenv').config();

async function start() {
  const app = express();

  const { schema } = require('./graphql/schema.js');
  const { getUserFromToken } = require('./utils/auth.js');

  const server = new ApolloServer({
    schema,
  });

  await server.start();

  app.use('/graphql', cors(), bodyParser.json(), expressMiddleware(server, {
    context: async ({ req }) => {
      const token = req.headers.authorization || '';
      const user = getUserFromToken(token);
      return { user };
    },
  }));
  await mongoose.connect(process.env.MONGO_URI||"mongodb://localhost:27017/graphqlLab");
  console.log("connected to DB");
  
  app.listen(4000, () => {
    console.log("🚀 Server ready at http://localhost:4000/graphql");
  });
}

start();