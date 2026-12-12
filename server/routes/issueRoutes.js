
const express = require("express");
const router = express.Router();

const {
    createIssue,
    getIssues,
    assignIssue,
    updateIssueStatus,
    getEmployees
} = require("../controllers/issueController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// Employee and Admin
router.post("/", protect, createIssue);
router.get("/", protect, getIssues);

// Admin only
router.put("/:id/assign", protect, adminOnly, assignIssue);

// Logged-in users (assignment checked inside controller)
router.put("/:id/status", protect, updateIssueStatus);

router.get("/employees", protect, adminOnly, getEmployees);
module.exports = router;
