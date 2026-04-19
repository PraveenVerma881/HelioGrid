const genAI = require('../config/gemini');

exports.generateSpeciesDescription = async (speciesName) => {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });
  const prompt = `Provide a detailed, concise description of the ${speciesName}, focusing on its habitat, unique characteristics, and the reasons/timeline for its extinction. Keep it to approximately 150 words.`;
  
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
};
