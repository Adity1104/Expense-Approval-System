const Expense = require("../models/Expense");

const createExpense = async (req, res) => {
  try {
    const { title, amount, category, date, description } = req.body;

    if (!title || !amount || !category || !date) {
      return res.status(400).json({ message: "Title, amount, category and date are required" });
    }

    const receiptUrl = req.file ? `/uploads/${req.file.filename}` : "";

    const expense = await Expense.create({
      user: req.user._id,
      title,
      amount,
      category,
      date,
      description: description || "",
      receiptUrl,
    });

    return res.status(201).json(expense);
  } catch (error) {
    return res.status(500).json({ message: "Could not create expense", error: error.message });
  }
};

const getExpenses = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = {};

    if (req.user.role === "employee") {
      filter.user = req.user._id;
    }

    if (status && ["pending", "approved", "rejected"].includes(status)) {
      filter.status = status;
    }

    const expenses = await Expense.find(filter)
      .populate("user", "name email")
      .populate("reviewedBy", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(expenses);
  } catch (error) {
    return res.status(500).json({ message: "Could not fetch expenses", error: error.message });
  }
};

const updateExpenseStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, managerComment } = req.body;

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Status must be approved or rejected" });
    }

    const expense = await Expense.findById(id);
    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    expense.status = status;
    expense.managerComment = managerComment || "";
    expense.reviewedBy = req.user._id;
    expense.reviewedAt = new Date();

    await expense.save();

    const updatedExpense = await Expense.findById(id)
      .populate("user", "name email")
      .populate("reviewedBy", "name email");

    return res.status(200).json(updatedExpense);
  } catch (error) {
    return res.status(500).json({ message: "Could not update expense", error: error.message });
  }
};

module.exports = { createExpense, getExpenses, updateExpenseStatus };
