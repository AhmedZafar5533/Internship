export const checkAdmin = (req, res, next) => {
  if (!req.isAuthenticated())
    return res.status(401).json({ message: "Unauthorized access" });
  if (req.user && req.user.role === "admin") {
    return next();
  } else {
    return res.status(403).json({ message: "Access denied." });
  }
};
