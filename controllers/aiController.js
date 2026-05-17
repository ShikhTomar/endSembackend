const axios = require("axios");

const Candidate = require("../models/Candidate");


const aiShortlist = async (req, res) => {

  try {

    const {
      requiredSkills,
      minExperience
    } = req.body;

    // get all candidates
    const candidates = await Candidate.find();

    // create prompt
    const prompt = `
You are an expert HR recruiter.

Job Requirements:
Required Skills: ${requiredSkills.join(", ")}
Minimum Experience: ${minExperience} years

Candidates:
${candidates.map((c, index) => `
${index + 1}.
Name: ${c.name}
Skills: ${c.skills.join(", ")}
Experience: ${c.experience} years
Projects: ${c.projects}
`).join("\n")}

Task:
1. Rank candidates from best to worst
2. Explain why each candidate is suitable
3. Give match percentage
4. Keep answer short and professional
`;

    // API request
    const response = await axios.post(

      "https://openrouter.ai/api/v1/chat/completions",

      {
         model: "openai/gpt-4o-mini",

  max_tokens: 300,
        messages: [
          {
            role: "user",
            content: prompt
          }
        ]
      },

      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json"
        }
      }

    );

    // send AI response
    res.status(200).json({
      success: true,
      aiResponse:
        response.data.choices[0].message.content
    });

  } catch (error) {

    console.log(error.response?.data || error.message);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};


module.exports = {
  aiShortlist
};