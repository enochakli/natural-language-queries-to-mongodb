const Groq = require("groq-sdk").default;
require("dotenv").config();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const askLLM = async (userMessage, model) => {
  const messages = [
    { role: "user", content: userMessage },
  ];

  const response = await groq.chat.completions.create({
    model: model,  // has to be a string, "{model name}" when sent from frontend (i.e. model = "openai/gpt-oss-20b", not openai/gpt-oss-20b)
    messages,
    temperature: 0.5,
    max_completion_tokens: 1024,
    top_p: 1,
    stop: null,
    stream: false,
  });

  return response.choices[0]?.message?.content || "";
};

module.exports = { askLLM };
