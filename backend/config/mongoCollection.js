const { MongoClient, ObjectId } = require("mongodb");
require("dotenv").config();

const mongoConfig = {
  serverUrl: process.env.MONGO_URL || "mongodb://localhost:27017",
  database: process.env.DB_NAME || "natural_language_queries",
};

let _client = null;
let _db = null;

async function connectToDb() {
  if (_db) return _db;
  _client = new MongoClient(mongoConfig.serverUrl);
  await _client.connect();
  _db = _client.db(mongoConfig.database);
  console.log("Connected to MongoDB:", mongoConfig.database);
  return _db;
}

const getUsersCollection = async () => {
  const db = await connectToDb();
  return db.collection("users");
};

const getChatsCollection = async () => {
  const db = await connectToDb();
  return db.collection("chats");
};

module.exports = { getUsersCollection, getChatsCollection, ObjectId, connectToDb};
