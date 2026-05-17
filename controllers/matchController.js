const Candidate = require("../models/Candidate");

const matchCandidates = async (req, res) => {

  try {

    const { requiredSkills, minExperience } = req.body;

    const candidates = await Candidate.find();

    const rankedCandidates = candidates.map(candidate => {

      // matched skills
      const matchedSkills = candidate.skills.filter(skill =>
        requiredSkills.includes(skill)
      );

      // skill score
      const skillScore =
        matchedSkills.length / requiredSkills.length;

      // experience score
      const experienceScore =
        candidate.experience >= minExperience ? 1 : 0;

      // total score
      const totalScore =
        (skillScore * 0.8) + (experienceScore * 0.2);

      return {

        name: candidate.name,
        email: candidate.email,
        skills: candidate.skills,
        experience: candidate.experience,

        matchedSkills,

        matchScore: Math.round(totalScore * 100)

      };

    });

    // sort descending
    rankedCandidates.sort(
      (a, b) => b.matchScore - a.matchScore
    );

    res.status(200).json({
      success: true,
      candidates: rankedCandidates
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

module.exports = {
  matchCandidates
};