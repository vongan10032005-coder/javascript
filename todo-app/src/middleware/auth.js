const User = require('../models/User');

// Middleware: Kiểm tra admin
exports.isAdmin = async (req, res, next) => {
  try {
    const adminId = req.body.adminId || req.headers['x-user-id'];
    
    if (!adminId) {
      return res.status(401).json({
        success: false,
        message: 'User ID is required'
      });
    }

    const user = await User.findById(adminId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied: Admin role required'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Middleware: Gắn user vào request
exports.attachUser = async (req, res, next) => {
  try {
    const userId = req.body.userId || req.headers['x-user-id'];
    
    if (userId) {
      const user = await User.findById(userId);
      if (user) {
        req.user = user;
      }
    }
    next();
  } catch (error) {
    next();
  }
};