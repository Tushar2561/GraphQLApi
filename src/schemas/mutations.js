'use strict';

/**
 * GraphQL Mutation Type Definitions
 * ---------------------------------------
 * These define all the mutation operations your API supports.
 * They must match the resolvers defined in src/resolvers/main.js
 */

module.exports = [
  `
  # Root Mutation type for performing write operations
  type Mutation {
    # Create a new product (Admin only)
    createProduct(input: CreateProductInput!): Product!

    # Login mutation returning a JWT token
    login(email: String!, password: String!): String!
  }

  # Input type for creating a new product
  input CreateProductInput {
    name: String!
    description: String
    price: Float!
    categoryId: ID!
    inStock: Boolean = true
  }
  `
];
