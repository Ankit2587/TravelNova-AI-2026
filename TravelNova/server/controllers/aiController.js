const { generateTrip } = require("../services/geminiService");

const createTrip = async (req, res) => {
  try {
    const trip = await generateTrip(req.body);

    res.status(200).json({
      success: true,
      trip,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to generate trip.",
    });
  }
};

module.exports = { createTrip };