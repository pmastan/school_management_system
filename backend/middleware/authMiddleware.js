const jwt = require("jsonwebtoken");

exports.verifyRole = (...roles) => {
  return (req, res, next) => {
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({
        message: "No Token",
      });
    }

    const decoded = jwt.verify(
      token.split(" ")[1],
      "secretkey"
    );

    if (!roles.includes(decoded.role)) {
      return res.status(403).json({
        message: "Access Denied",
      });
    }

    req.user = decoded;

    next();
  };
};