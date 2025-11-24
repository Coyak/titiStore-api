const jwt = require('jsonwebtoken');
const { User } = require('../models');

const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET, async (err, userPayload) => {
    if (err) return res.sendStatus(403);

    try {
        // Optional: Fetch full user from DB to ensure they still exist/have roles
        const user = await User.findByPk(userPayload.id);
        if (!user) return res.sendStatus(403);
        
        req.user = user;
        next();
    } catch (error) {
        console.error(error);
        return res.sendStatus(500);
    }
  });
};

const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Admin access required' });
  }
};

module.exports = { authenticateToken, isAdmin };
