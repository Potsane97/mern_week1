# mern_week1
# MongoDB Week 1 – Data Layer Fundamentals and Advanced Techniques

## 🚀 Objective
This assignment demonstrates understanding of MongoDB fundamentals, including:
- Database setup and collection creation
- CRUD operations
- Advanced queries with filtering, projection, sorting, and pagination
- Aggregation pipelines
- Indexing and performance analysis

---

## 📂 Files

- `insert_books.js` – Inserts multiple book documents into the `books` collection in the `plp_bookstore` database.
- `queries.js` – Contains all MongoDB queries covering CRUD, advanced queries, aggregation pipelines, and indexing.
- Screenshot – Shows sample data in MongoDB Compass or Atlas.

---

## 🛠️ Setup Instructions

### 1️⃣ MongoDB Setup
You can use **MongoDB Atlas** (cloud) or **local MongoDB**.

#### MongoDB Atlas
1. Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a free cluster.
3. Add a database user (e.g., `plp_bookstore`) with a password.
4. Whitelist your IP address in the Network Access settings.
5. Copy your connection string and replace it in `insert_books.js` and `queries.js`:

```text
mongodb+srv://<username>:<password>@cluster0.k1i9i9j.mongodb.net/plp_bookstore?retryWrites=true&w=majority
