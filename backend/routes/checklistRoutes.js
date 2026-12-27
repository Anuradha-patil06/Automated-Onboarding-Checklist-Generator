const express = require("express");
const Checklist = require("../models/checklist");
const {
    commonTasks,
    roleTasks,
    departmentTasks
} = require("../data/taskTemplates");

const router = express.Router();

// Automatic checklist generation
router.post("/generate", async (req, res) => {
    try {
        const { role, department } = req.body;

        if (!role || !department) {
            return res.status(400).json({
                message: "Role and department are required"
            });
        }

        if (!Object.hasOwn(roleTasks, role) ||
            !Object.hasOwn(departmentTasks, department)) {
            return res.status(400).json({
                message: "Invalid role or department"
            });
        }

        const tasks = [
            ...commonTasks,
            ...roleTasks[role],
            ...departmentTasks[department]
        ].map(title => ({ title, completed: false }));

        const checklist = await Checklist.create({
            role,
            department,
            tasks
        });

        res.status(201).json({
            message: "Checklist generated successfully",
            checklist
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to generate checklist",
            error: error.message
        });
    }
});

// Get all checklists
router.get("/", async (req, res) => {
    try {
        const checklists = await Checklist.find();

        res.status(200).json({
            message: "Checklists fetched successfully",
            checklists
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch checklists",
            error: error.message
        });
    }
});

// Update task completion status
router.put("/:checklistId/task/:taskId", async (req, res) => {
    try {
        const { checklistId, taskId } = req.params;
        const { completed } = req.body;

        const checklist = await Checklist.findById(checklistId);

        if (!checklist) {
            return res.status(404).json({
                message: "Checklist not found"
            });
        }

        const task = checklist.tasks.id(taskId);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        task.completed = completed;

        await checklist.save();

        res.status(200).json({
            message: "Task updated successfully",
            checklist
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update task",
            error: error.message
        });
    }
});

// Get checklist progress
router.get("/:checklistId/progress", async (req, res) => {
    try {
        const { checklistId } = req.params;

        const checklist = await Checklist.findById(checklistId);

        if (!checklist) {
            return res.status(404).json({
                message: "Checklist not found"
            });
        }

        const totalTasks = checklist.tasks.length;

        const completedTasks = checklist.tasks.filter(
            task => task.completed === true
        ).length;

        const remainingTasks = totalTasks - completedTasks;

        const progressPercentage = totalTasks === 0
            ? 0
            : (completedTasks / totalTasks) * 100;

        res.status(200).json({
            message: "Progress fetched successfully",
            totalTasks,
            completedTasks,
            remainingTasks,
            progressPercentage: Number(progressPercentage.toFixed(2))
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch progress",
            error: error.message
        });
    }
});

// Edit task title
router.put("/:checklistId/task/:taskId/edit", async (req, res) => {
    try {
        const { checklistId, taskId } = req.params;
        const { title } = req.body;

        if (!title) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        const checklist = await Checklist.findById(checklistId);

        if (!checklist) {
            return res.status(404).json({
                message: "Checklist not found"
            });
        }

        const task = checklist.tasks.id(taskId);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        task.title = title;

        await checklist.save();

        res.status(200).json({
            message: "Task edited successfully",
            checklist
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to edit task",
            error: error.message
        });
    }
});
// Add a task
router.post("/:checklistId/task", async (req, res) => {
    try {
        const title = String(req.body.title || "").trim();

        if (!title) {
            return res.status(400).json({ message: "Task title is required" });
        }

        const checklist = await Checklist.findById(req.params.checklistId);

        if (!checklist) {
            return res.status(404).json({ message: "Checklist not found" });
        }

        checklist.tasks.push({ title });
        await checklist.save();

        res.status(201).json({ checklist });
    } catch (error) {
        res.status(500).json({ message: "Failed to add task" });
    }
});

// Delete a task
router.delete("/:checklistId/task/:taskId", async (req, res) => {
    try {
        const checklist = await Checklist.findById(req.params.checklistId);
        const task = checklist && checklist.tasks.id(req.params.taskId);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        task.deleteOne();
        await checklist.save();

        res.status(200).json({ checklist });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete task" });
    }
});
module.exports = router;