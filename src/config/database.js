require('dotenv').config();
const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.DB_FILE || path.join(__dirname, '../../database.sqlite'),
  logging: false, // Set to true to see SQL queries
});

module.exports = sequelize;
