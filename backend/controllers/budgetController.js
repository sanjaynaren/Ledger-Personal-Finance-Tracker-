const asyncHandler = require("../middleware/asyncHandler");
const Budget = require("../models/Budget");
const Transaction = require("../models/Transaction");

// @desc    Get budgets for a given month/year, with computed "spent" per category
// @route   GET /api/budgets?month=&year=
// @access  Private
const getBudgets = asyncHandler(async (req, res) => {
  const now = new Date();
  const month = parseInt(req.query.month) || now.getMonth() + 1;
  const year = parseInt(req.query.year) || now.getFullYear();

  const budgets = await Budget.find({ user: req.user._id, month, year }).populate(
    "category",
    "name icon color"
  );

  const startOfMonth = new Date(year, month - 1, 1);
  const endOfMonth = new Date(year, month, 0, 23, 59, 59);

  const spentByCategory = await Transaction.aggregate([
    {
      $match: {
        user: req.user._id,
        type: "expense",
        date: { $gte: startOfMonth, $lte: endOfMonth },
      },
    },
    { $group: { _id: "$category", spent: { $sum: "$amount" } } },
  ]);

  const spentMap = {};
  spentByCategory.forEach((s) => {
    spentMap[s._id.toString()] = s.spent;
  });

  const result = budgets.map((b) => ({
    _id: b._id,
    category: b.category,
    limit: b.limit,
    month: b.month,
    year: b.year,
    spent: spentMap[b.category._id.toString()] || 0,
  }));

  res.json(result);
});

// @desc    Create or update a budget for a category/month/year (upsert)
// @route   POST /api/budgets
// @access  Private
const setBudget = asyncHandler(async (req, res) => {
  const { category, limit, month, year } = req.body;

  if (!category || limit === undefined || !month || !year) {
    res.status(400);
    throw new Error("category, limit, month and year are required");
  }

  const budget = await Budget.findOneAndUpdate(
    { user: req.user._id, category, month, year },
    { limit },
    { new: true, upsert: true, runValidators: true }
  ).populate("category", "name icon color");

  res.status(201).json(budget);
});

// @desc    Delete a budget
// @route   DELETE /api/budgets/:id
// @access  Private
const deleteBudget = asyncHandler(async (req, res) => {
  const budget = await Budget.findOne({ _id: req.params.id, user: req.user._id });

  if (!budget) {
    res.status(404);
    throw new Error("Budget not found");
  }

  await budget.deleteOne();
  res.json({ message: "Budget removed" });
});

module.exports = { getBudgets, setBudget, deleteBudget };
