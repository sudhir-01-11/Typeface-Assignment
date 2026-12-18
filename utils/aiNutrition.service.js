import OpenAI from "openai";
import config from '../config/config.js'

const client = new OpenAI({
  apiKey: config.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1", // Swap to "https://openrouter.ai/api/v1" if using OpenRouter
});

export const extractNutritionFromImage = async ({
  imageUrl,
  foodName,
  quantity,
  unit = "serving",
}) => {
  try {
    const prompt = `
Analyze this image (either a plate of food or a packaged nutrition facts label) and calculate the nutritional values for:
- Food Item: ${foodName}
- Quantity: ${quantity} ${unit}

If it is a nutrition label, scale the per-serving values to match "${quantity} ${unit}".
If it is a photo of food, estimate realistic nutritional values for "${quantity} ${unit}".

Return ONLY a valid JSON object with these exact numeric keys (use 0 if unknown or not present):
{
  "calories": number,
  "proteinGrams": number,
  "carbsGrams": number,
  "fatGrams": number,
  "vitaminAMcg": number,
  "vitaminCMg": number,
  "vitaminDMcg": number,
  "calciumMg": number,
  "ironMg": number,
  "potassiumMg": number,
  "sodiumMg": number
}
`;

    const response = await client.chat.completions.create({
      model: "meta-llama/llama-4-scout-17b-16e-instruct", // Open-source vision model on Groq
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            {
              type: "image_url",
              image_url: { url: imageUrl },
            },
          ],
        },
      ],
      response_format: { type: "json_object" }, // Guarantees clean JSON without markdown backticks
      temperature: 0.1, // Low temperature for consistent numeric extraction
    });

    const rawContent = response.choices[0]?.message?.content;
    if (!rawContent) {
      throw new Error("Empty response from AI vision model");
    }

    const parsed = JSON.parse(rawContent);

    // Sanitize and cast every field to Number so Mongoose validation never fails
    return {
      calories: Number(parsed.calories) || 0,
      proteinGrams: Number(parsed.proteinGrams) || 0,
      carbsGrams: Number(parsed.carbsGrams) || 0,
      fatGrams: Number(parsed.fatGrams) || 0,
      vitaminAMcg: Number(parsed.vitaminAMcg) || 0,
      vitaminCMg: Number(parsed.vitaminCMg) || 0,
      vitaminDMcg: Number(parsed.vitaminDMcg) || 0,
      calciumMg: Number(parsed.calciumMg) || 0,
      ironMg: Number(parsed.ironMg) || 0,
      potassiumMg: Number(parsed.potassiumMg) || 0,
      sodiumMg: Number(parsed.sodiumMg) || 0,
    };
  } catch (error) {
    console.error("AI nutrition extraction failed:", error);
    throw new Error("Failed to extract nutrition details from image");
  }
};