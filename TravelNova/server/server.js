const express = require("express");
const cors = require("cors");

require("dotenv").config();
console.log("KEY:", process.env.GEMINI_API_KEY);
const aiRoutes = require("./routes/aiRoutes");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", aiRoutes);
app.get("/", (req, res) => {
    res.send("🌍 TravelNova API is Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});