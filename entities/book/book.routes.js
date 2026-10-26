import express from "express";
import { bookRepository } from "./book.repository.js";
import { loanRepository } from "../loan/loan.repository.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const includeCopies = req.query.includeCopies !== "false";
  const books = await bookRepository.findAll({ includeCopies });
  res.json(books);
});

router.get("/:isbn", async (req, res) => {
  const includeCopies = req.query.includeCopies !== "false";
  const book = await bookRepository.findByIsbn(req.params.isbn, { includeCopies });

  if (!book) {
    return res.status(404).json({ message: "Title not found" });
  }

  res.json(book);
});

router.get("/:isbn/stock", async (req, res) => {
  const stock = await bookRepository.isInStock(req.params.isbn);

  if (!stock) {
    return res.status(404).json({ message: "Title not found" });
  }

  res.json(stock);
});

router.get("/:isbn/loans", async (req, res) => {
  const book = await bookRepository.findByIsbn(req.params.isbn, { includeCopies: false });

  if (!book) {
    return res.status(404).json({ message: "Title not found" });
  }

  res.json(await loanRepository.findByBook(book.isbn));
});

router.post("/", async (req, res) => {
  if (!req.body?.isbn) {
    return res.status(400).json({ message: "isbn is required" });
  }

  const book = await bookRepository.create(req.body);
  res.status(201).json(book);
});

router.put("/:isbn", async (req, res) => {
  const book = await bookRepository.update(req.params.isbn, req.body);

  if (!book) {
    return res.status(404).json({ message: "Title not found" });
  }

  res.json(book);
});

router.delete("/:isbn", async (req, res) => {
  const book = await bookRepository.delete(req.params.isbn);

  if (!book) {
    return res.status(404).json({ message: "Title not found" });
  }

  if (book.conflict) {
    return res.status(409).json({ message: "Cannot delete a book that has copies" });
  }

  res.status(204).send();
});

export default router;
