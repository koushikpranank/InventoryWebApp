const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const itemController = require("../controllers/item.controller");
const authMiddleware = require("../middleware/auth.middleware");
const validate = require("../middleware/validation.middleware");

const itemValidation = [
  body("name").notEmpty().withMessage("Name required").isLength({ max: 150 }),
  body("price").optional().isFloat({ min: 0 }),
  body("quantity").optional().isInt({ min: 0 }),
  body("sku").optional().isString().isLength({ max: 50 }),
  body("status").optional().isIn(["active", "inactive", "archived"]),
];

router.use(authMiddleware);

router.get("/", itemController.getAllItems);
router.get("/low-stock", itemController.getLowStock);
router.get("/:id", itemController.getItemById);
router.post("/", itemValidation, validate, itemController.createItem);
router.put("/:id", itemValidation, validate, itemController.updateItem);
router.delete("/:id", itemController.deleteItem);

module.exports = router;
