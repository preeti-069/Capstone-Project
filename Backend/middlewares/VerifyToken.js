const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  const token = req.cookies.access_token;

  if (!token) {
    return res.status(401).json({ message: "Access Denied. No token found" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("✅ Decoded JWT:", decoded); // Debug log
    req.user = decoded;
    next();
  } catch (error) {
    console.error(" Invalid token:", error.message); // Optional logging
    return res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = { verifyToken };