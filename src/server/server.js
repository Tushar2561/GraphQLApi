'use strict';

const express = require('express');
const { ApolloServer } = require('apollo-server-express');
const { verifyToken } = require('../utils/auth');
const mongoose = require('mongoose');
const schema = require('../schemas/schema');
const cors = require('cors');

// ✅ MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce';

async function startServer() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  // ✅ Create Apollo Server with context
  const server = new ApolloServer({
    schema,
    context: ({ req }) => {
      const token = req.headers.authorization || '';
      const user = verifyToken(token);
      return { user, req };
    },
    formatError: (err) => {
      console.error('GraphQL Error:', err);
      return err;
    },
  });

  await server.start();
  server.applyMiddleware({ app, path: '/graphql' });

  // ✅ Connect MongoDB
  mongoose
    .connect(MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch((err) => console.error('❌ MongoDB Connection Error:', err));

  // ✅ Start server
  const PORT = process.env.PORT || 9999;
  app.listen(PORT, () => {
    console.log(`🚀 Server ready at http://localhost:${PORT}${server.graphqlPath}`);
  });
}

startServer();
