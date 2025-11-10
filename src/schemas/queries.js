'use strict';

/**
 * GraphQL Query Type Definitions
 * ---------------------------------------
 * These define the top-level query operations your API supports.
 * They match the resolvers defined in src/resolvers/main.js
 */

module.exports = [
  `
  # Root Query type for fetching data
  type Query {
    # Fetch paginated list of products with optional filters and sorting
    products(
      offset: Int = 0,
      limit: Int = 20,
      sortBy: String,
      filter: ProductFilter
    ): ProductPage!

    # Fetch a single product by its ID
    product(id: ID!): Product

    # Fetch all categories
    categories: [Category!]!

    # Fetch currently logged-in user (requires JWT)
    me: User
  }

  # Paginated response type for products
  type ProductPage {
    totalCount: Int!
    items: [Product!]!
  }

  # Input filters for product search
  input ProductFilter {
    categoryIds: [ID!]
    minPrice: Float
    maxPrice: Float
    inStock: Boolean
    search: String
  }

  # Product type definition
  type Product {
    _id: ID!
    name: String!
    description: String
    price: Float!
    inStock: Boolean!
    category: Category
    createdAt: String
  }

  # Category type definition
  type Category {
    _id: ID!
    name: String!
    description: String
  }

  # User type definition
  type User {
    _id: ID!
    name: String
    email: String
    role: String
  }
  `
];
