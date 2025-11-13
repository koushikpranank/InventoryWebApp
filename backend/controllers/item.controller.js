// controllers/item.controller.js
const db = require("../models");
const Item = db.Item;
const User = db.User;

// @desc    Get all items with pagination
exports.getAllItems = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const where = {};
    if (req.query.category) where.category = req.query.category;
    if (req.query.status) where.status = req.query.status;

    const { count, rows } = await Item.findAndCountAll({
      where,
      limit,
      offset,
      include: [{ model: User, as: "user", attributes: ["id", "username", "email"] }],
      order: [["created_at", "DESC"]],
    });

    res.json({
      success: true,
      data: {
        items: rows,
        pagination: {
          total: count,
          page,
          limit,
          totalPages: Math.ceil(count / limit),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get low stock items
exports.getLowStock = async (req, res, next) => {
  try {
    const items = await Item.findAll({
      where: { quantity: { [db.Sequelize.Op.lte]: db.Sequelize.col("reorder_point") } },
      order: [["quantity", "ASC"]],
    });
    res.json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single item
exports.getItemById = async (req, res, next) => {
  try {
    const item = await Item.findByPk(req.params.id, {
      include: [{ model: User, as: "user", attributes: ["id", "username", "email"] }],
    });

    if (!item)
      return res.status(404).json({ success: false, message: "Item not found" });

    res.json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new item
exports.createItem = async (req, res, next) => {
  try {
    const { name, description, category, sku, price, quantity, reorder_point, image_url, status } = req.body;

    const item = await Item.create({
      user_id: req.userId,
      name,
      description,
      category,
      sku,
      price,
      quantity,
      reorder_point,
      image_url,
      status,
    });

    res.status(201).json({ success: true, message: "Item created successfully", data: item });
  } catch (error) {
    next(error);
  }
};

// @desc    Update item
exports.updateItem = async (req, res, next) => {
  try {
    const item = await Item.findByPk(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Item not found" });

    if (item.user_id !== req.userId && req.userRole !== "admin")
      return res.status(403).json({ success: false, message: "Not authorized" });

    const { name, description, category, sku, price, quantity, reorder_point, image_url, status } = req.body;

    await item.update({
      name: name || item.name,
      description: description ?? item.description,
      category: category || item.category,
      sku: sku || item.sku,
      price: price ?? item.price,
      quantity: quantity ?? item.quantity,
      reorder_point: reorder_point ?? item.reorder_point,
      image_url: image_url || item.image_url,
      status: status || item.status,
    });

    res.json({ success: true, message: "Item updated successfully", data: item });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete item
exports.deleteItem = async (req, res, next) => {
  try {
    const item = await Item.findByPk(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Item not found" });

    if (item.user_id !== req.userId && req.userRole !== "admin")
      return res.status(403).json({ success: false, message: "Not authorized" });

    await item.destroy();
    res.json({ success: true, message: "Item deleted successfully" });
  } catch (error) {
    next(error);
  }
};