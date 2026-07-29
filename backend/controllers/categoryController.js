const asyncHandler = require("../middleware/asyncHandler");
const Category = require("../models/Category");

// @desc    Get all categories available to the user (global + their own)
// @route   GET /api/categories
// @access  Private
const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({
    $or: [{ user: null }, { user: req.user._id }],
  }).sort({ type: 1, name: 1 });

  res.json(categories);
});

// @desc    Create a custom category
// @route   POST /api/categories
// @access  Private
const createCategory = asyncHandler(async (req, res) => {
  const { name, type, icon, color } = req.body;

  if (!name || !type) {
    res.status(400);
    throw new Error("Name and type are required");
  }

  const category = await Category.create({
    user: req.user._id,
    name,
    type,
    icon,
    color,
  });

  res.status(201).json(category);
});

// @desc    Update a custom category (only categories owned by the user)
// @route   PUT /api/categories/:id
// @access  Private
const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findOne({ _id: req.params.id, user: req.user._id });

  if (!category) {
    res.status(404);
    throw new Error("Category not found or you don't have permission to edit it");
  }

  category.name = req.body.name ?? category.name;
  category.icon = req.body.icon ?? category.icon;
  category.color = req.body.color ?? category.color;

  const updated = await category.save();
  res.json(updated);
});

// @desc    Delete a custom category
// @route   DELETE /api/categories/:id
// @access  Private
const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findOne({ _id: req.params.id, user: req.user._id });

  if (!category) {
    res.status(404);
    throw new Error("Category not found or you don't have permission to delete it");
  }

  await category.deleteOne();
  res.json({ message: "Category removed" });
});

module.exports = { getCategories, createCategory, updateCategory, deleteCategory };
