const { getChatsCollection, ObjectId, connectToDb } = require("../config/mongoCollection");

// Create a new chat session
const createChatSession = async (username) => {
  const chats = await getChatsCollection();
  const chat = {
    username,
    chatName: "New Chat",
    messages: [],
    hasDataset: false, // initially no dataset
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const insertInfo = await chats.insertOne(chat);
  if (!insertInfo.acknowledged) throw new Error("Could not create chat session");

  return insertInfo.insertedId.toString();
};

// Attach a dataset to a chat (must be CSV parsed into JSON array)
const attachDataset = async (chatId, jsonArray) => {
  if (!jsonArray.length) throw new Error("CSV dataset is empty");

  const db = await connectToDb();
  const collectionName = `chat_${chatId}`;
  const collection = db.collection(collectionName);
  await collection.insertMany(jsonArray);

  const chats = await getChatsCollection();
  await chats.updateOne(
    { _id: new ObjectId(chatId) },
    { $set: { hasDataset: true, updatedAt: new Date() } }
  );

  return collectionName;
};

// Other chat functions (addMessage, getChatMessages, deleteChat) stay the same
const addMessage = async (chatId, content, role, username = null) => {
  const chats = await getChatsCollection();

  const message = { role, content, createdAt: new Date() };
  if (role === "user" && username) message.username = username;

  const result = await chats.updateOne(
    { _id: new ObjectId(chatId) },
    {
      $push: { messages: message },
      $set: { updatedAt: new Date() },
    }
  );

  if (result.modifiedCount === 0)
    throw new Error("Chat not found or message not added");

  return message;
};

const getChatMessages = async (chatId) => {
  const chats = await getChatsCollection();
  const chat = await chats.findOne({ _id: new ObjectId(chatId) });
  if (!chat) throw new Error("Chat session not found");
  return chat.messages;
};

const getChats = async(user) => {
  const chats = await getChatsCollection();
  return await chats.find({ username: user });
}

const deleteChat = async (chatId) => {
  const chats = await getChatsCollection();
  const result = await chats.deleteOne({ _id: new ObjectId(chatId) });
  if (result.deletedCount === 0) throw new Error("Chat not found or could not be deleted");
  return true;
};

const getChatsByUser = async (username) => {
  const chats = await getChatsCollection();
  return chats
    .find({ username })
    .project({ messages: 0 })   // Don’t return the giant messages array
    .toArray();
};

const renameChat = async (chatId, newName) => {
  const chats = await getChatsCollection();

  const result = await chats.updateOne(
    { _id: new ObjectId(chatId) },
    { $set: { chatName: newName, updatedAt: new Date() } }
  );

  if (result.modifiedCount === 0)
    throw new Error("Chat not found or name not updated");

  return true;
};

module.exports = { createChatSession, attachDataset, addMessage, getChatMessages, getChats, deleteChat, getChatsByUser, renameChat };
