import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"];

  if (!token) return res.status(403).json({ message: "Unauthorized" });

  // Expecting "Bearer <token>"
  const tokenValue = token.split(" ")[1];

  jwt.verify(tokenValue, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: "Invalid token" });

    req.user = decoded; // Store user data in request
    next();
  });
};
