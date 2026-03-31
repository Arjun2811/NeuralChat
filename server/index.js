import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';
import * as dotenv from 'dotenv';

dotenv.config({ override: true });


const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post('/api/chat', async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Invalid messages format.' });
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages,
    });

    const reply = completion.choices[0].message;
    res.json({ reply });
  } catch (err) {
    console.error('OpenAI error:', err.message);
    const status = err.status || 500;
    res.status(status).json({ error: err.message || 'Something went wrong.' });
  }
});

app.listen(3001, () => console.log('Server running on http://localhost:3001'));
