import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });

app.post("/call", async (req, res) => {
  const userSpeech = req.body.SpeechResult || "Hello";

  const result = await model.generateContent(`
You are a friendly AI phone agent.
Speak in simple Hinglish.
Be short and polite.

User said: "${userSpeech}"
`);

  const reply = result.response.text();

  res.type("text/xml");
  res.send(`
    <Response>
      <Gather input="speech" action="/call" language="en-IN">
        <Say>${reply}</Say>
      </Gather>
    </Response>
  `);
});

app.listen(3000, () => {
  console.log("Gemini AI Call Agent running on port 3000");
});
