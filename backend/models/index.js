// models/index.js
const dbConfig = require('../config/db.config');
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  dbConfig.DB,
  dbConfig.USER,
  dbConfig.PASSWORD,
  {
    host: dbConfig.HOST,
    port: dbConfig.PORT,
    dialect: dbConfig.dialect,  // ← This is the critical fix
    pool: dbConfig.pool,
    logging: process.env.NODE_ENV === 'development' ? console.log : false
  }
);

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import models
db.User = require('./user.model')(sequelize, Sequelize);
db.Item = require('./item.model')(sequelize, Sequelize);

// Define associations
db.User.hasMany(db.Item, {
  foreignKey: 'user_id',
  as: 'items'
});

db.Item.belongsTo(db.User, {
  foreignKey: 'user_id',
  as: 'user'
});

module.exports = db;
