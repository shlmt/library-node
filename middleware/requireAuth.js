/** Blocks access to protected API routes unless an admin is logged in. */
export const requireAuth = (req, res, next) => {
  if (!req.session?.isAdmin) {
    return res.status(401).json({ message: "נדרשת התחברות של מנהל" });
  }

  next();
};
