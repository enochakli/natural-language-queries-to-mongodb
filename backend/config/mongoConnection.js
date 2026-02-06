const { MongoClient } = require("mongodb");
require("dotenv").config();

let _connection = undefined;

const connect = async () => {
  if (!_connection) {
    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
    _connection = client.db(process.env.DB_NAME);
    console.log("MongoDB connected");
  }
  return _connection;
};

module.exports = connect;
