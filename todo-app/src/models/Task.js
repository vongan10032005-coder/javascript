const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  creator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  assignees: [
    {
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      isCompleted: {
        type: Boolean,
        default: false
      },
      completedAt: {
        type: Date
      }
    }
  ],
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'completed'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  dueDate: {
    type: Date
  },
  completedAt: {
    type: Date
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  }
});

// Middleware: Kiểm tra xem tất cả assignees đã hoàn thành chưa
taskSchema.pre('save', function(next) {
  if (this.assignees.length > 0) {
    const allCompleted = this.assignees.every(a => a.isCompleted);
    if (allCompleted && this.assignees.length > 0) {
      this.status = 'completed';
      this.completedAt = new Date();
    }
  }
  next();
});

module.exports = mongoose.model('Task', taskSchema);