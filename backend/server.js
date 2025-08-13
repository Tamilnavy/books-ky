const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/booksky", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Create a schema
const BookSchema = new mongoose.Schema({
  title: String,
  author: String,
  description: String,
  notes: String,
});

// Create a model
const Book = mongoose.model("Book", BookSchema);

// API to add book
app.post("/add-book", async (req, res) => {
  const newBook = new Book(req.body);
  await newBook.save();
  res.send("Book saved successfully!");
});

// API to get all books
app.get("/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// Start the server
app.listen(3000, () => console.log("Server running at http://localhost:3000"));