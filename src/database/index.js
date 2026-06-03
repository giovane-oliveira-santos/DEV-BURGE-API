import { Sequelize } from 'sequelize';
import mongoose from 'mongoose';
import DatabaseConfig from '../config/database.cjs';
import USER from '../app/models/User.js';
import Product from '../app/models/Product.js';
import Category from '../app/models/Category.js';

const models = [USER, Product, Category];

class Database {
  constructor() {
    this.init();
    this.mongo();
  }

  init() {
    this.connection = new Sequelize(DatabaseConfig);
    models
      .map((model) => model.init(this.connection))
      .map(
        (model) => model.associate && model.associate(this.connection.models),
      );
  }

  mongo() {
    this.mongooseConnnection = mongoose.connect(
      'mongodb://localhost:27017/devburguer',
    );
  }
}

export default new Database();
