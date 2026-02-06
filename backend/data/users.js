const { getUsersCollection } = require("../config/mongoCollection");
const bcrypt = require("bcrypt");

const registerUser = async (username, email, password) => {
  const users = await getUsersCollection(); // ✅ await the function
  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = { username, email, password: hashedPassword };
  const insertInfo = await users.insertOne(newUser);
  if (!insertInfo.acknowledged) throw new Error("Could not add user");

  return { username, email };
};

const getUserByEmail = async (email) => {
  const users = await getUsersCollection();
  return await users.findOne({ email });
};

module.exports = { registerUser, getUserByEmail };
