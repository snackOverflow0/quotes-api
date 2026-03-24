import {
  findAll,
  findById,
  create,
  update,
  remove,
  getRandom
} from "../services/quotes.service.js";

import validateQuote from "../utils/validateQuote.js";

// GET /quotes 
export function getQuotes(req, res) {
  res.json(findAll());
}

// GET /quotes/:id 
export function getQuoteById(req, res) {
  const { id } = req.params;
  const quote = findById(Number(id));

  if (!quote) return res.status(404).json({ error: "Quote not found" });

  res.json(quote);
}

// POST /quotes 
export function createQuote(req, res) {
  const { text, author } = req.body;

  if (!validateQuote(text)) {
    return res.status(400).json({ error: "Invalid quote text" });
  }

  const newQuote = create(text, author);
  res.status(201).json(newQuote);
}

// PUT /quotes/:id 
export function updateQuote(req, res) {
  const { id } = req.params;
  const { text, author } = req.body;

  const updated = update(Number(id), { text, author });

  if (!updated) return res.status(404).json({ error: "Quote not found" });

  res.json(updated);
}

// DELETE /quotes/:id 
export function deleteQuote(req, res) {
  const { id } = req.params;

  const deleted = remove(Number(id));
  if (!deleted) return res.status(404).json({ error: "Quote not found" });

  res.json({ message: "Quote deleted" });
}

// GET /quotes/random/quote 
export function getRandomQuote(req, res) {
  const random = getRandom();

  if (!random) return res.status(404).json({ error: "No quotes available" });

  res.json(random);
}