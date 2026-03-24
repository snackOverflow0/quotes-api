let quotes = [];
let currentId = 1;

// GET ALL
export function findAll() {
  return quotes;
}

// GET BY ID
export function findById(id) {
  return quotes.find(q => q.id === id);
}

// CREATE
export function create(text, author = "Unknown") {
  const newQuote = {
    id: currentId++,
    text,
    author,
    createdAt: new Date()
  };

  quotes.push(newQuote);
  return newQuote;
}

// UPDATE
export function update(id, data) {
  const quote = findById(id);
  if (!quote) return null;

  quote.text = data.text ?? quote.text;
  quote.author = data.author ?? quote.author;

  return quote;
}

// DELETE
export function remove(id) {
  const index = quotes.findIndex(q => q.id === id);
  if (index === -1) return false;

  quotes.splice(index, 1);
  return true;
}

// RANDOM QUOTE
export function getRandom() {
  if (quotes.length === 0) return null;

  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}