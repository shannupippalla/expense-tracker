const jwt = require('jsonwebtoken');
module.exports = function(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.sendStatus(401);
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (e) {
    res.sendStatus(401);
  }
};
