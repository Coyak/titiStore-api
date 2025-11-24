const jwt = require('jsonwebtoken');
const { User } = require('../models');

const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ message: 'No autenticado' });
  }

  jwt.verify(token, process.env.JWT_SECRET, async (err, userPayload) => {
    if (err) {
      return res.status(403).json({ message: 'Token inválido' });
    }

    try {
      const user = await User.findByPk(userPayload.id);
      if (!user) {
        return res.status(403).json({ message: 'Usuario no válido' });
      }

      req.user = user;
      next();
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error interno de autenticación' });
    }
  });
};

const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Se requieren permisos de administrador' });
  }
};

module.exports = { authenticateToken, isAdmin };
