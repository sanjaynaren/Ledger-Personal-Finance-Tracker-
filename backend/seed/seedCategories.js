// Seeds a set of default global categories (user: null) shared by all users.
// Run with: npm run seed
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Category = require("../models/Category");

dotenv.config();

const defaultCategories = [
  { name: "Salary", type: "income", color: "#22c55e", icon: "wallet" },
  { name: "Freelance", type: "income", color: "#10b981", icon: "briefcase" },
  { name: "Investments", type: "income", color: "#059669", icon: "trending-up" },
  { name: "Other Income", type: "income", color: "#34d399", icon: "plus-circle" },

  { name: "Rent", type: "expense", color: "#ef4444", icon: "home" },
  { name: "Groceries", type: "expense", color: "#f59e0b", icon: "shopping-cart" },
  { name: "Utilities", type: "expense", color: "#3b82f6", icon: "zap" },
  { name: "Transport", type: "expense", color: "#8b5cf6", icon: "car" },
  { name: "Dining Out", type: "expense", color: "#ec4899", icon: "coffee" },
  { name: "Entertainment", type: "expense", color: "#f43f5e", icon: "film" },
  { name: "Healthcare", type: "expense", color: "#06b6d4", icon: "heart" },
  { name: "Shopping", type: "expense", color: "#d946ef", icon: "shopping-bag" },
  { name: "Other Expense", type: "expense", color: "#64748b", icon: "more-horizontal" },
];

const run = async () => {
  await connectDB();

  for (const cat of defaultCategories) {
    await Category.findOneAndUpdate(
      { user: null, name: cat.name, type: cat.type },
      cat,
      { upsert: true, new: true }
    );
  }

  console.log(`Seeded ${defaultCategories.length} default categories`);
  await mongoose.connection.close();
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
