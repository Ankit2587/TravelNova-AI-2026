const { OpenAI } = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

async function generateTrip(data) {
  const prompt = `
Destination: ${data.destination}
Budget: ${data.budget}
Days: ${data.days}
Travel Style: ${data.travelStyle}

Generate a complete travel itinerary in markdown.
`;

  const completion = await client.chat.completions.create({
    model: "openrouter/free",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });
console.log(JSON.stringify(completion, null, 2));
  return completion.choices[0].message.content;
}

module.exports = { generateTrip };