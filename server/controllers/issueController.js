
const Issue = require("../models/Issue");
const User = require("../models/User");
const handleControllerError = require("../utils/handleControllerError");

// Create Issue
const createIssue = async (req, res) => {
    try {
        const { title, description, priority } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                message: "Title and description are required"
            });
        }

        const issue = await Issue.create({
            title,
            description,
            priority,
            createdBy: req.user._id
        });

        res.status(201).json({
            message: "Issue created successfully",
            issue
        });

    } catch (error) {
        return handleControllerError(res, error);
    }
};

// Get Issues
const getIssues = async (req, res) => {
    try {
        let issues;

        if (req.user.role === "admin") {
            issues = await Issue.find()
                .populate("createdBy", "name email")
                .populate("assignedTo", "name email")
                .sort({ createdAt: -1 });
        } else {
            issues = await Issue.find({
                $or: [
                    { createdBy: req.user._id },
                    { assignedTo: req.user._id }
                ]
            })
                .populate("createdBy", "name email")
                .populate("assignedTo", "name email")
                .sort({ createdAt: -1 });
        }

        res.status(200).json(issues);

    } catch (error) {
        return handleControllerError(res, error);
    }
};

// Assign Issue (Admin Only)
const assignIssue = async (req, res) => {
    try {
        const { assignedTo } = req.body;

        if (!assignedTo) {
            return res.status(400).json({
                message: "Employee ID is required"
            });
        }

        const employee = await User.findOne({
            _id: assignedTo,
            role: "employee"
        });

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        const issue = await Issue.findByIdAndUpdate(
            req.params.id,
            { assignedTo },
            { new: true, runValidators: true }
        );

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        res.status(200).json({
            message: "Issue assigned successfully",
            issue
        });

    } catch (error) {
        return handleControllerError(res, error);
    }
};

// Update Issue Status
const updateIssueStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = ["Open", "In Progress", "Resolved"];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid issue status"
            });
        }

        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        if (
            req.user.role !== "admin" &&
            issue.assignedTo?.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: "You can only update issues assigned to you"
            });
        }

        issue.status = status;
        await issue.save();

        res.status(200).json({
            message: "Issue status updated successfully",
            issue
        });

    } catch (error) {
        return handleControllerError(res, error);
    }
};

const getEmployees = async (req, res) => {
    try {
        const employees = await User.find({ role: "employee" })
            .select("name email");

        res.status(200).json(employees);

    } catch (error) {
        return handleControllerError(res, error);
    }
};



module.exports = {
    createIssue,
    getIssues,
    assignIssue,
    updateIssueStatus,
    getEmployees
};