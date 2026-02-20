const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { isAdmin } = require('../middleware/auth');

// ===== LEVEL 1 APIs =====
router.get('/all', taskController.getAllTasks);
router.get('/user/:username', taskController.getTasksByUsername);
router.get('/today', taskController.getTodaysTasks);
router.get('/uncompleted', taskController.getUncompletedTasks);
router.get('/lastname/:lastName', taskController.getTasksByLastName);

// ===== CRUD Operations =====
router.post('/create', taskController.createTask);
router.delete('/delete/:taskId', taskController.deleteTask);

// ===== LEVEL 3 - Advanced =====
router.post('/assign/:taskId', taskController.assignTaskToUser);
router.put('/complete/:taskId', taskController.completeTaskByUser);
router.get('/assigned/:userId', taskController.getAssignedTasks);

module.exports = router;