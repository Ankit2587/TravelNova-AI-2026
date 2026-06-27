const express = require("express");
const router = express.Router();

const { createTrip } = require("../controllers/aiController");

router.post("/generate-trip", createTrip);

module.exports = router;