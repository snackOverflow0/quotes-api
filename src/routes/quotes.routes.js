import { Router } from "express";
import {
  getQuotes,
  getQuoteById,
  createQuote,
  updateQuote,
  deleteQuote,
  getRandomQuote
} from "../controllers/quotes.controller.js";

const router = Router();

// CRUD
router.get("/", getQuotes);
router.get("/:id", getQuoteById);
router.post("/", createQuote);
router.put("/:id", updateQuote);
router.delete("/:id", deleteQuote);

// Random quote
router.get("/random/quote", getRandomQuote);

export default router;