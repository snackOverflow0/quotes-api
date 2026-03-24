// src/server.js
import express from "express";
import quotesRoutes from "./routes/quotes.routes.js";

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Quotes routes
app.use("/quotes", quotesRoutes);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});