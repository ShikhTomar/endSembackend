const express = require("express");

const router = express.Router();

const {
  addCandidate,
  getCandidates
} = require("../controllers/candidateController");


// POST → Add Candidate
router.post("/", addCandidate);


// GET → Get All Candidates
router.get("/", getCandidates);


module.exports = router;