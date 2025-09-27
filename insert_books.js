const { MongoClient } = require("mongodb");

// MongoDB connection URL
// For local MongoDB: "mongodb://localhost:27017"
// For MongoDB Atlas, use your connection string
const url = "mongodb+srv://plp_bookstore:mesh@cluster0.k1i9i9j.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const client = new MongoClient(url);

// Database and collection
const dbName = "plp_bookstore";
const collectionName = "books";

async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    // Books array
    const books = [
      {
        title: "The Pragmatic Programmer",
        author: "Andrew Hunt",
        genre: "Programming",
        published_year: 1999,
        price: 45.99,
        in_stock: true,
        pages: 352,
        publisher: "Addison-Wesley"
      },
      {
        title: "Clean Code",
        author: "Robert C. Martin",
        genre: "Programming",
        published_year: 2008,
        price: 39.99,
        in_stock: true,
        pages: 464,
        publisher: "Prentice Hall"
      },
      {
        title: "You Don't Know JS",
        author: "Kyle Simpson",
        genre: "Programming",
        published_year: 2015,
        price: 29.99,
        in_stock: true,
        pages: 278,
        publisher: "O'Reilly"
      },
      {
        title: "Eloquent JavaScript",
        author: "Marijn Haverbeke",
        genre: "Programming",
        published_year: 2018,
        price: 25.50,
        in_stock: false,
        pages: 472,
        publisher: "No Starch Press"
      },
      {
        title: "The Alchemist",
        author: "Paulo Coelho",
        genre: "Fiction",
        published_year: 1988,
        price: 12.99,
        in_stock: true,
        pages: 208,
        publisher: "HarperOne"
      },
      {
        title: "Sapiens: A Brief History of Humankind",
        author: "Yuval Noah Harari",
        genre: "History",
        published_year: 2011,
        price: 19.95,
        in_stock: true,
        pages: 443,
        publisher: "Harper"
      },
      {
        title: "Astrophysics for People in a Hurry",
        author: "Neil deGrasse Tyson",
        genre: "Science",
        published_year: 2017,
        price: 15.00,
        in_stock: false,
        pages: 224,
        publisher: "W. W. Norton & Company"
      },
      {
        title: "The Name of the Wind",
        author: "Patrick Rothfuss",
        genre: "Fantasy",
        published_year: 2007,
        price: 22.00,
        in_stock: true,
        pages: 662,
        publisher: "DAW Books"
      },
      {
        title: "Atomic Habits",
        author: "James Clear",
        genre: "Self-help",
        published_year: 2018,
        price: 18.00,
        in_stock: true,
        pages: 320,
        publisher: "Avery"
      },
      {
        title: "The Little Prince",
        author: "Antoine de Saint-Exupéry",
        genre: "Children",
        published_year: 1943,
        price: 9.99,
        in_stock: true,
        pages: 96,
        publisher: "Reynal & Hitchcock"
      },
      {
        title: "Introduction to Algorithms",
        author: "Thomas H. Cormen",
        genre: "Education",
        published_year: 2009,
        price: 89.50,
        in_stock: false,
        pages: 1312,
        publisher: "MIT Press"
      },
      {
        title: "The Pragmatic Start",
        author: "Robert C. Martin",
        genre: "Programming",
        published_year: 2012,
        price: 34.99,
        in_stock: true,
        pages: 298,
        publisher: "Prentice Hall"
      }
    ];

    const result = await collection.insertMany(books);
    console.log(`${result.insertedCount} books inserted successfully.`);
  } catch (err) {
    console.error("Error inserting books:", err);
  } finally {
    await client.close();
  }
}

run();
