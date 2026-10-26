import express from "express";
import { loanRepository } from "./loan.repository.js";

const router = express.Router();

router.post("/loans", async (req, res) => {
  const { memberId, barcode } = req.body ?? {};

  if (!memberId || !barcode) {
    return res.status(400).json({ message: "memberId and barcode are required" });
  }

  const loan = await loanRepository.borrow(req.body);
  res.status(201).json(loan);
});

router.post("/book-copies/:barcode/return", async (req, res) => {
  res.json(await loanRepository.returnByBarcode(req.params.barcode));
});

export default router;
