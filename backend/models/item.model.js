// models/item.model.js
module.exports = (sequelize, Sequelize) => {
  const Item = sequelize.define(
    "item",
    {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      user_id: { type: Sequelize.INTEGER, allowNull: false },
      name: { type: Sequelize.STRING(150), allowNull: false },
      description: { type: Sequelize.TEXT },
      category: { type: Sequelize.STRING(100) },
      sku: { type: Sequelize.STRING(50), unique: true },
      price: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
      quantity: { type: Sequelize.INTEGER, defaultValue: 0 },
      reorder_point: { type: Sequelize.INTEGER, defaultValue: 10 },
      image_url: { type: Sequelize.STRING(255) },
      status: {
        type: Sequelize.ENUM("active", "inactive", "archived"),
        defaultValue: "active",
      },
    },
    {
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return Item;
};
