const { MongoClient } = require("mongodb");

// Replace with your Atlas connection string
const url = "mongodb+srv://plp_bookstore:mesh@cluster0.k1i9i9j.mongodb.net/plp_bookstore?retryWrites=true&w=majority";
const client = new MongoClient(url);

const dbName = "plp_bookstore";
const collectionName = "books";

async function runQueries() {
  try {
    await client.connect();
    console.log("Connected to MongoDB Atlas");

    const db = client.db(dbName);
    const books = db.collection(collectionName);

    // 1️⃣ Find all books in a specific genre
    const programmingBooks = await books.find({ genre: "Programming" }).toArray();
    console.log("Programming Books:", programmingBooks);

    // 2️⃣ Find books published after 2010
    const recentBooks = await books.find({ published_year: { $gt: 2010 } }).toArray();
    console.log("Books published after 2010:", recentBooks);

    // 3️⃣ Find books by a specific author
    const martinBooks = await books.find({ author: "Robert C. Martin" }).toArray();
    console.log("Books by Robert C. Martin:", martinBooks);

    // 4️⃣ Update the price of a specific book
    const updateResult = await books.updateOne(
      { title: "Clean Code" },
      { $set: { price: 42.99 } }
    );
    console.log("Updated documents:", updateResult.modifiedCount);

    // 5️⃣ Delete a book by its title
    const deleteResult = await books.deleteOne({ title: "The Little Prince" });
    console.log("Deleted documents:", deleteResult.deletedCount);

    // 6️⃣ Advanced query: in stock AND published after 2010
    const filteredBooks = await books.find({ in_stock: true, published_year: { $gt: 2010 } }).toArray();
    console.log("In-stock books after 2010:", filteredBooks);

    // 7️⃣ Projection: return only title, author, and price
    const projectedBooks = await books.find({}, { projection: { title: 1, author: 1, price: 1, _id: 0 } }).toArray();
    console.log("Projected books (title, author, price):", projectedBooks);

    // 8️⃣ Sorting by price ascending
    const sortedAsc = await books.find().sort({ price: 1 }).toArray();
    console.log("Books sorted by price ascending:", sortedAsc);

    // Sorting by price descending
    const sortedDesc = await books.find().sort({ price: -1 }).toArray();
    console.log("Books sorted by price descending:", sortedDesc);

    // 9️⃣ Pagination: 5 books per page, skip first 5
    const page2 = await books.find().skip(5).limit(5).toArray();
    console.log("Page 2 books (5 per page):", page2);

    //  🔟 Aggregation: average price by genre
    const avgPriceByGenre = await books.aggregate([
      { $group: { _id: "$genre", avgPrice: { $avg: "$price" } } }
    ]).toArray();
    console.log("Average price by genre:", avgPriceByGenre);

    // 1️⃣1️⃣ Author with most books
    const topAuthor = await books.aggregate([
      { $group: { _id: "$author", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]).toArray();
    console.log("Author with most books:", topAuthor);

    // 1️⃣2️⃣ Books by decade
    const booksByDecade = await books.aggregate([
      { $group: { _id: { $multiply: [ { $floor: { $divide: ["$published_year", 10] } }, 10 ] }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]).toArray();
    console.log("Books grouped by decade:", booksByDecade);

    // 1️⃣3️⃣ Indexing
    await books.createIndex({ title: 1 }); // single-field index
    await books.createIndex({ author: 1, published_year: 1 }); // compound index

    const explain = await books.find({ title: "Clean Code" }).explain("executionStats");
    console.log("Explain output for title search:", explain);

  } catch (err) {
    console.error("Error running queries:", err);
  } finally {
    await client.close();
  }
}

runQueries();
