const express = require("express");
const {
  createExpense,
  getExpenses,
  updateExpenseStatus,
} = require("../controllers/expenseController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

router.post("/", protect, authorizeRoles("employee"), upload.single("receipt"), createExpense);
router.get("/", protect, getExpenses);
router.put("/:id", protect, authorizeRoles("manager"), updateExpenseStatus);

module.exports = router;
