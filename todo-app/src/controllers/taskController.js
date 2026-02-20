const Task = require('../models/Task');
const User = require('../models/User');

exports.assignTaskToUser = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { userId, assigneeId, adminId, dueDate } = req.body;

    // Validate ObjectId format
    if (!taskId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Task ID không hợp lệ'
      });
    }

    const actualAdminId = adminId || userId;

    const admin = await User.findById(actualAdminId);
    if (!admin || admin.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Chỉ admin mới có thể phân công task'
      });
    }

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy task'
      });
    }

    const assigneeIdToUse = assigneeId || userId;
    
    const assignee = await User.findById(assigneeIdToUse);
    if (!assignee) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy user được phân công'
      });
    }

    const alreadyAssigned = task.assignees.some(a => a.userId.toString() === assigneeIdToUse);
    if (alreadyAssigned) {
      return res.status(400).json({
        success: false,
        message: 'User đã được phân công cho task này rồi'
      });
    }

    task.assignees.push({
      userId: assigneeIdToUse,
      isCompleted: false
    });

    if (dueDate) {
      task.dueDate = new Date(dueDate);
    }

    await task.save();
    await task.populate('creator', 'username email firstName lastName');
    await task.populate('assignees.userId', 'username email firstName lastName');

    res.status(200).json({
      success: true,
      message: 'Phân công task thành công',
      data: task
    });
  } catch (error) {
    console.error('Assign task error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Lỗi phân công task'
    });
  }
};

// User hoàn thành task của họ
exports.completeTaskByUser = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { userId } = req.body;

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    const assignee = task.assignees.find(a => a.userId.toString() === userId);
    if (!assignee) {
      return res.status(404).json({
        success: false,
        message: 'User not assigned to this task'
      });
    }

    assignee.isCompleted = true;
    assignee.completedAt = new Date();

    // Kiểm tra xem tất cả assignees đã hoàn thành chưa
    const allCompleted = task.assignees.every(a => a.isCompleted);
    if (allCompleted) {
      task.status = 'completed';
      task.completedAt = new Date();
    }

    await task.save();
    await task.populate('creator', 'username email firstName lastName');
    await task.populate('assignees.userId', 'username email firstName lastName');

    res.status(200).json({
      success: true,
      message: 'Task completed by user',
      data: task
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Lấy task được phân công cho user
exports.getAssignedTasks = async (req, res) => {
  try {
    const { userId } = req.params;

    const tasks = await Task.find({
      'assignees.userId': userId
    })
      .populate('creator', 'username email firstName lastName')
      .populate('assignees.userId', 'username email firstName lastName')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Lấy tất cả các task
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate('creator', 'username email firstName lastName')
      .populate('assignees.userId', 'username email firstName lastName')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Các API khác (tương tự Level 1)
exports.getTasksByUsername = async (req, res) => {
  try {
    const { username } = req.params;
    
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const tasks = await Task.find({
      $or: [
        { creator: user._id },
        { 'assignees.userId': user._id }
      ]
    })
      .populate('creator', 'username email firstName lastName')
      .populate('assignees.userId', 'username email firstName lastName')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getTodaysTasks = async (req, res) => {
  try {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const tasks = await Task.find({
      createdAt: {
        $gte: startOfDay,
        $lte: endOfDay
      }
    })
      .populate('creator', 'username email firstName lastName')
      .populate('assignees.userId', 'username email firstName lastName')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
      date: new Date().toISOString().split('T')[0]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getUncompletedTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      status: { $ne: 'completed' }
    })
      .populate('creator', 'username email firstName lastName')
      .populate('assignees.userId', 'username email firstName lastName')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getTasksByLastName = async (req, res) => {
  try {
    const { lastName } = req.params;
    
    const users = await User.find({
      lastName: { $regex: lastName, $options: 'i' }
    });

    if (users.length === 0) {
      return res.status(200).json({
        success: true,
        count: 0,
        data: []
      });
    }

    const userIds = users.map(u => u._id);
    
    const tasks = await Task.find({
      $or: [
        { creator: { $in: userIds } },
        { 'assignees.userId': { $in: userIds } }
      ]
    })
      .populate('creator', 'username email firstName lastName')
      .populate('assignees.userId', 'username email firstName lastName')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.createTask = async (req, res) => {
  try {
    const { title, description, userId, dueDate, priority } = req.body;

    if (!title || !userId) {
      return res.status(400).json({
        success: false,
        message: 'Tiêu đề và User ID là bắt buộc'
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy user'
      });
    }

    const task = new Task({
      title,
      description,
      creator: userId,
      assignees: [{
        userId: userId,
        isCompleted: false
      }],
      dueDate: dueDate ? new Date(dueDate) : null,
      priority
    });

    await task.save();
    await task.populate('creator', 'username email firstName lastName');
    await task.populate('assignees.userId', 'username email firstName lastName');

    res.status(201).json({
      success: true,
      message: 'Task được tạo thành công',
      data: task
    });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Lỗi tạo task'
    });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    
    await Task.findByIdAndDelete(taskId);

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};