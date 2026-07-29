const mongoose = require("mongoose");
const asyncHandler = require("../middleware/asyncHandler");
const Transaction = require("../models/Transaction");

// @desc    List transactions with filters + pagination
// @route   GET /api/transactions?type=&category=&startDate=&endDate=&page=&limit=&search=
// @access  Private
const getTransactions = asyncHandler(async (req, res) => {
  const { type, category, startDate, endDate, search, page = 1, limit = 20 } = req.query;

  const filter = { user: req.user._id };
  if (type) filter.type = type;
  if (category) filter.category = category;
  if (startDate || endDate) {
    filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);
  }
  if (search) filter.description = { $regex: search, $options: "i" };

  const pageNum = Math.max(parseInt(page), 1);
  const limitNum = Math.min(Math.max(parseInt(limit), 1), 100);

  const [transactions, total] = await Promise.all([
    Transaction.find(filter)
      .populate("category", "name type icon color")
      .sort({ date: -1, createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    Transaction.countDocuments(filter),
  ]);

  res.json({
    transactions,
    page: pageNum,
    totalPages: Math.ceil(total / limitNum) || 1,
    totalCount: total,
  });
});

// @desc    Get single transaction
// @route   GET /api/transactions/:id
// @access  Private
const getTransaction = asyncHandler(async (req, res) => {
  const transaction = await Transaction.findOne({ _id: req.params.id, user: req.user._id }).populate(
    "category",
    "name type icon color"
  );

  if (!transaction) {
    res.status(404);
    throw new Error("Transaction not found");
  }
  res.json(transaction);
});

// @desc    Create a transaction
// @route   POST /api/transactions
// @access  Private
const createTransaction = asyncHandler(async (req, res) => {
  const { category, type, amount, description, date, isRecurring, recurrenceInterval } = req.body;

  if (!category || !type || !amount) {
    res.status(400);
    throw new Error("Category, type and amount are required");
  }

  const transaction = await Transaction.create({
    user: req.user._id,
    category,
    type,
    amount,
    description,
    date: date || Date.now(),
    isRecurring: !!isRecurring,
    recurrenceInterval: isRecurring ? recurrenceInterval : null,
  });

  const populated = await transaction.populate("category", "name type icon color");
  res.status(201).json(populated);
});

// @desc    Update a transaction
// @route   PUT /api/transactions/:id
// @access  Private
const updateTransaction = asyncHandler(async (req, res) => {
  const transaction = await Transaction.findOne({ _id: req.params.id, user: req.user._id });

  if (!transaction) {
    res.status(404);
    throw new Error("Transaction not found");
  }

  const fields = ["category", "type", "amount", "description", "date", "isRecurring", "recurrenceInterval"];
  fields.forEach((field) => {
    if (req.body[field] !== undefined) transaction[field] = req.body[field];
  });

  const updated = await transaction.save();
  const populated = await updated.populate("category", "name type icon color");
  res.json(populated);
});

// @desc    Delete a transaction
// @route   DELETE /api/transactions/:id
// @access  Private
const deleteTransaction = asyncHandler(async (req, res) => {
  const transaction = await Transaction.findOne({ _id: req.params.id, user: req.user._id });

  if (!transaction) {
    res.status(404);
    throw new Error("Transaction not found");
  }

  await transaction.deleteOne();
  res.json({ message: "Transaction removed" });
});

// @desc    Dashboard summary: totals, by-category breakdown, monthly trend
// @route   GET /api/transactions/summary?month=&year=
// @access  Private
const getSummary = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const now = new Date();
  const month = parseInt(req.query.month) || now.getMonth() + 1;
  const year = parseInt(req.query.year) || now.getFullYear();

  const startOfMonth = new Date(year, month - 1, 1);
  const endOfMonth = new Date(year, month, 0, 23, 59, 59);

  // Totals for the selected month
  const totals = await Transaction.aggregate([
    { $match: { user: userId, date: { $gte: startOfMonth, $lte: endOfMonth } } },
    { $group: { _id: "$type", total: { $sum: "$amount" } } },
  ]);

  const income = totals.find((t) => t._id === "income")?.total || 0;
  const expense = totals.find((t) => t._id === "expense")?.total || 0;

  // Spending by category (expenses only) for the selected month
  const byCategory = await Transaction.aggregate([
    { $match: { user: userId, type: "expense", date: { $gte: startOfMonth, $lte: endOfMonth } } },
    { $group: { _id: "$category", total: { $sum: "$amount" } } },
    { $lookup: { from: "categories", localField: "_id", foreignField: "_id", as: "category" } },
    { $unwind: "$category" },
    { $project: { _id: 0, category: "$category.name", color: "$category.color", total: 1 } },
    { $sort: { total: -1 } },
  ]);

  // Last 6 months income vs expense trend
  const sixMonthsAgo = new Date(year, month - 6, 1);
  const trend = await Transaction.aggregate([
    { $match: { user: userId, date: { $gte: sixMonthsAgo, $lte: endOfMonth } } },
    {
      $group: {
        _id: { year: { $year: "$date" }, month: { $month: "$date" }, type: "$type" },
        total: { $sum: "$amount" },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);

  res.json({
    month,
    year,
    income,
    expense,
    balance: income - expense,
    byCategory,
    trend,
  });
});

module.exports = {
  getTransactions,
  getTransaction,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getSummary,
};
