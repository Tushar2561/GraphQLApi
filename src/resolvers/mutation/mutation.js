'use strict';

module.exports = [
  `
  type Mutation {
    # Create a new product (Admin only)
    createProduct(input: CreateProductInput!): Product!

    # Create a new category (Admin only)
    createCategory(name: String!, description: String): Category!

    # Login mutation returning a JWT token
    login(email: String!, password: String!): String!
  }

  # Input type for product creation
  input CreateProductInput {
    name: String!
    description: String
    price: Float!
    categoryId: ID!
    inStock: Boolean = true
  }
  `
];
