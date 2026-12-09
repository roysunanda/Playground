import "dotenv/config";
import OpenAI from "openai";

const apiKey = process.env.OPENAI_KEY;
const client = new OpenAI({
  apiKey,
});

const response = await client.responses.create({
  model: "gpt-5.6-luna",
  input: "write a short story about how dinosours are extinct?",
});

console.log(response.output_text);
