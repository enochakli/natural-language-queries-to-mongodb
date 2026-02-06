const express = require("express");
const router = express.Router();
const multer = require("multer");
const csv = require("csvtojson");
const auth = require("../middleware/auth");
const {
  createChatSession,
  attachDataset,
  addMessage,
  getChatMessages,
  deleteChat,
  getChats, 
  renameChat,
  getChatsByUser
} = require("../data/chats");
const { getChatsCollection, ObjectId, connectToDb } = require("../config/mongoCollection");
const { getUserByEmail } = require("../data/users");
const { askLLM } = require("../services/llm");

// Multer for file upload
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Start chat session
router.post("/start", auth, async (req, res) => {
  try {
    const { email } = req.user;
    const user = await getUserByEmail(email);
    if (!user) return res.status(400).json({ error: "User not found" });

    const chatId = await createChatSession(user.username);
    res.json({
      message: "Chat session created. Upload a dataset to enable messaging.",
      chatId,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Upload dataset for a chat
router.post(
  "/upload-dataset",
  auth,
  upload.single("dataset"),
  async (req, res) => {
    try {
      const { chatId } = req.body;
      if (!chatId) return res.status(400).json({ error: "chatId required" });
      if (!req.file)
        return res.status(400).json({ error: "Dataset CSV file required" });

      const jsonArray = await csv().fromString(req.file.buffer.toString());
      await attachDataset(chatId, jsonArray);

      res.json({ message: "Dataset uploaded successfully", chatId });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// Send message (requires dataset)
router.post("/message", auth, async (req, res) => {
  try {
    const { chatId, content, model } = req.body;
    if (!chatId || !content || !model)
      return res.status(400).json({ error: "chatId, content, and model required" });

    const user = await getUserByEmail(req.user.email);
    if (!user) return res.status(400).json({ error: "User not found" });

    // Check if dataset exists
    const chats = await getChatsCollection();
    const chat = await chats.findOne({ _id: new ObjectId(chatId) });
    if (!chat || !chat.hasDataset)
      return res
        .status(400)
        .json({ error: "Upload a dataset before sending messages." });

    // Save user message
    const userMessage = await addMessage(
      chatId,
      content,
      "user",
      user.username
    );

    // Fetch dataset sample for LLM
    const db = await connectToDb();
    const collectionName = `chat_${chatId}`;
    const datasetSample = await db
      .collection(collectionName)
      .find()
      .limit(5)
      .toArray();

    const systemPrompt = `
You are an assistant that translates natural language requests into MongoDB queries.
Dataset sample (first 5 rows): ${JSON.stringify(datasetSample)}
Return ONLY a MongoDB find query as valid JSON. Do NOT add explanations.
User request: ${content}
    `;

    const mongoQueryString = await askLLM(systemPrompt, model);

    let queryResult = [];
    try {
      const filter = JSON.parse(mongoQueryString);
      queryResult = await db
        .collection(collectionName)
        .find(filter)
        .limit(50)
        .toArray();
    } catch (err) {
      queryResult = [`Error executing query: ${err.message}`];
    }

    const systemMessage = await addMessage(
      chatId,
      JSON.stringify(queryResult, null, 2),
      "system"
    );

    res.json({ userMessage, systemMessage });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get messages
router.get("/:chatId", async (req, res) => {
  try {
    const messages = await getChatMessages(req.params.chatId);
    res.json({ messages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete chat
router.delete("/:chatId", async (req, res) => {
  try {
    await deleteChat(req.params.chatId);
    res.json({ message: "Chat deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/all/:username", auth, async (req, res) => {
  try {
    const chats = await getChatsByUser(req.params.username); // correct
    res.json({ chats });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/rename", auth, async (req, res) => {
  try {
    const { chatId, newName } = req.body;

    if (!chatId || !newName)
      return res.status(400).json({ error: "chatId and newName required" });

    await renameChat(chatId, newName);

    res.json({ message: "Chat renamed successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
