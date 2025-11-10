'use strict';

const { generateToken } = require('../utils/auth');
const Product = require('../models/Product');
const Category = require('../models/Category');

/**
 * Main GraphQL resolvers
 * Handles all queries and mutations.
 */
module.exports = {
  Query: {
    /**
     * Fetch paginated list of products with filters, sorting, and pagination
     */
    products: async (parent, { offset = 0, limit = 20, sortBy, filter = {} }) => {
      const query = {};

      if (filter.categoryIds && filter.categoryIds.length > 0) {
        query.category = { $in: filter.categoryIds };
      }
      if (filter.inStock !== undefined) {
        query.inStock = filter.inStock;
      }
      if (filter.minPrice !== undefined || filter.maxPrice !== undefined) {
        query.price = {};
        if (filter.minPrice !== undefined) query.price.$gte = filter.minPrice;
        if (filter.maxPrice !== undefined) query.price.$lte = filter.maxPrice;
      }
      if (filter.search) {
        query.$text = { $search: filter.search };
      }

      const totalCount = await Product.countDocuments(query);
      const items = await Product.find(query)
        .sort(sortBy ? { [sortBy]: 1 } : { createdAt: -1 })
        .skip(offset)
        .limit(limit)
        .populate('category');

      return { totalCount, items };
    },

    /**
     * Fetch a single product by ID
     */
    product: async (parent, { id }) => {
      return await Product.findById(id).populate('category');
    },

    /**
     * Fetch all categories
     */
    categories: async () => {
      return await Category.find({});
    },

    /**
     * Fetch currently logged-in user info from JWT
     */
    me: async (parent, args, context) => {
      if (!context.user) throw new Error('Not authenticated');
      return context.user;
    },
  },

  Mutation: {
    /**
     * Login mutation — returns a JWT for a test admin user
     */
    login: async (parent, { email, password }) => {
      // Demo credentials — replace later with DB check
      if (email !== 'test@example.com' || password !== '1234') {
        throw new Error('Invalid credentials');
      }

      const user = {
        _id: 'user1',
        email,
        name: 'Demo User',
        role: 'admin',
      };

      const token = generateToken(user);
      return token;
    },

    /**
     * Create new product (Admin only)
     */
    createProduct: async (parent, { input }, context) => {
      if (!context.user || context.user.role !== 'admin') {
        throw new Error('Unauthorized');
      }

      const { name, description, price, categoryId, inStock } = input;

      const category = await Category.findById(categoryId);
      if (!category) {
        throw new Error('Invalid category ID');
      }

      const product = new Product({
        name,
        description,
        price,
        category: categoryId,
        inStock,
        createdAt: new Date(),
      });

      await product.save();
      await product.populate('category'); // ✅ Fix: ensure category is loaded before returning
      return product;
    },

    /**
     * Create new category (Admin only)
     */
    createCategory: async (parent, { name, description }, context) => {
      if (!context.user || context.user.role !== 'admin') {
        throw new Error('Unauthorized');
      }

      const existing = await Category.findOne({ name });
      if (existing) {
        throw new Error('Category with this name already exists');
      }

      const category = new Category({ name, description });
      await category.save();
      return category;
    },
  },
};
