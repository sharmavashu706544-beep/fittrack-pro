import User from "../models/User.js";

// Use after protect. The role is always read from the database.
const adminOnly = async (req, res, next) => {
  const user = await User.findById(req.userId);
  if (user?.role !== "admin") return res.status(403).json({ message: "Admins only" });
  next();
};

export default adminOnly;
