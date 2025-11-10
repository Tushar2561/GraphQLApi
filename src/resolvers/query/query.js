'use strict';

module.exports = [
  `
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

  type ProductPage {
    totalCount: Int!
    items: [Product!]!
  }

  input ProductFilter {
    categoryIds: [ID!]
    minPrice: Float
    maxPrice: Float
    inStock: Boolean
    search: String
  }

  type Product {
    _id: ID!
    name: String!
    description: String
    price: Float!
    inStock: Boolean!
    category: Category
    createdAt: String
  }

  type Category {
    _id: ID!
    name: String!
    description: String
  }

  type User {
    _id: ID!
    name: String
    email: String
    role: String
  }
  `
];
