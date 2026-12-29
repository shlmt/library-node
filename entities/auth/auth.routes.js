import express from "express";

const router = express.Router();

// POST /api/auth/login
router.post("/login", (req, res) => {
  const { email, password } = req.body ?? {};

  if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ message: "אימייל או סיסמה שגויים" });
  }

  req.session.isAdmin = true;
  res.json({ email });
});

// POST /api/auth/logout
router.post("/logout", (req, res) => {
  req.session.destroy(() => res.status(204).send());
});

// GET /api/auth/me
router.get("/me", (req, res) => {
  if (!req.session?.isAdmin) {
    return res.status(401).json({ message: "לא מחובר" });
  }

  res.json({ email: process.env.ADMIN_EMAIL });
});

export default router;
