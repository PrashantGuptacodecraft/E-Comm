import jwt from "jsonwebtoken";
import config from "../config/config.js";

function userMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Access denied. No token provided." });
    console.log("Access denied. No token provided.");
  }

  const token = authHeader.slice("Bearer ".length).trim();
  console.log("Token:", token);
  if (!token) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, config.JWT_SECRET);
    req.userId = decoded.userId;
    console.log("Decoded userId:", req.userId);
    next();
  } catch (error) {
    console.log("Invalid token.");
    return res.status(401).json({ error: "Invalid token." });
  }
}
export default userMiddleware;