const Candidate = require("../models/Candidate");


// Add Candidate
const addCandidate = async (req, res) => {

  try {

    const candidate = new Candidate(req.body);

    await candidate.save();

    res.status(201).json({
      success: true,
      message: "Candidate Added",
      candidate
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};


// Get All Candidates
const getCandidates = async (req, res) => {

  try {

    const candidates = await Candidate.find();

    res.status(200).json({
      success: true,
      candidates
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};


module.exports = {
  addCandidate,
  getCandidates
};