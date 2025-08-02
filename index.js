
const express = require("express");
const app = express();
const axios = require("axios");
require("dotenv").config();

const TELEGRAM_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("✅ CryptoKingAi Telegram Bot is running");
});

app.get("/api/send-test-alert", async (req, res) => {
  try {
    const message = `🚨 *Test Alert*\n\nThis is a test alert from your CryptoKingAi bot.`;
    const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;

    const response = await axios.post(telegramUrl, {
      chat_id: CHAT_ID,
      text: message,
      parse_mode: "Markdown"
    });

    res.status(200).json({ ok: true, result: response.data });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({
      ok: false,
      error: err.response?.data || err.message,
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server listening on ${PORT}`));
