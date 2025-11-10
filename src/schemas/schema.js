'use strict';

const { makeExecutableSchema } = require('@graphql-tools/schema');
const Resolvers = require('../resolvers/main');

/**
 * Unified GraphQL Schema (Single SDL)
 * Combines all types, queries, and mutations in one place.
 */

const typeDefs = `
  scalar DateTime

  type Query {
    products(
      offset: Int = 0,
      limit: Int = 20,
      sortBy: String,
      filter: ProductFilter
    ): ProductPage!

    product(id: ID!): Product
    categories: [Category!]!
    me: User
  }

  type Mutation {
    createProduct(input: CreateProductInput!): Product!
    createCategory(name: String!, description: String): Category!
    login(email: String!, password: String!): String!
  }

  # --- Product Models ---

  input ProductFilter {
    categoryIds: [ID!]
    minPrice: Float
    maxPrice: Float
    inStock: Boolean
    search: String
  }

  input CreateProductInput {
    name: String!
    description: String
    price: Float!
    categoryId: ID!
    inStock: Boolean = true
  }

  type ProductPage {
    totalCount: Int!
    items: [Product!]!
  }

  type Product {
    _id: ID!
    name: String!
    description: String
    price: Float!
    inStock: Boolean!
    category: Category
    createdAt: DateTime
  }

  # --- Category Model ---
  type Category {
    _id: ID!
    name: String
    description: String
  }

  # --- User / Auth Models ---
  type User {
    _id: ID!
    name: String
    email: String
    role: String
  }
`;

const schema = makeExecutableSchema({
  typeDefs,
  resolvers: Resolvers,
  allowUndefinedInResolve: false,
});

module.exports = schema;
