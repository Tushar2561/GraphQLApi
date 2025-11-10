const fs = require('fs');
const path = require('path');
const typeDefs = fs.readFileSync(path.join(__dirname, 'schema.gql'), 'utf8');

const resolvers = require('../resolvers/main');

module.exports = { typeDefs, resolvers };
