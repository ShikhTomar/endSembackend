const express = require("express");

const router = express.Router();

const {
  matchCandidates
} = require("../controllers/matchController");


// POST → Match Candidates
router.post("/", matchCandidates);

module.exports = router;