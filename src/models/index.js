const Sequelize = require('sequelize');
const config = require('../config/database');

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

const sequelize = new Sequelize(dbConfig.database, dbConfig.username, dbConfig.password, {
  host: dbConfig.host,
  dialect: dbConfig.dialect,
  logging: false,
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import models
db.User = require('./user')(sequelize);
db.Category = require('./category')(sequelize);
db.Product = require('./product')(sequelize);
db.CartItem = require('./cartItem')(sequelize);
db.Order = require('./order')(sequelize);
db.OrderItem = require('./orderItem')(sequelize);

// Associations
// Category <-> Product
db.Category.hasMany(db.Product, { foreignKey: 'categoryId', as: 'products' });
db.Product.belongsTo(db.Category, { foreignKey: 'categoryId', as: 'category' });

// User <-> CartItem
db.User.hasMany(db.CartItem, { foreignKey: 'userId', as: 'cartItems' });
db.CartItem.belongsTo(db.User, { foreignKey: 'userId', as: 'user' });

// Product <-> CartItem
db.Product.hasMany(db.CartItem, { foreignKey: 'productId', as: 'cartItems' });
db.CartItem.belongsTo(db.Product, { foreignKey: 'productId', as: 'product' });

// User <-> Order
db.User.hasMany(db.Order, { foreignKey: 'userId', as: 'orders' });
db.Order.belongsTo(db.User, { foreignKey: 'userId', as: 'user' });

// Order <-> OrderItem
db.Order.hasMany(db.OrderItem, { foreignKey: 'orderId', as: 'items' });
db.OrderItem.belongsTo(db.Order, { foreignKey: 'orderId', as: 'order' });

// Product <-> OrderItem
db.Product.hasMany(db.OrderItem, { foreignKey: 'productId', as: 'orderItems' });
db.OrderItem.belongsTo(db.Product, { foreignKey: 'productId', as: 'product' });

module.exports = db;
