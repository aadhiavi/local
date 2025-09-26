require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const AshForm = require("./model/form");

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ Error connecting to MongoDB:", err));

// Form submission route
app.post('/form-data', async (req, res) => {
  const { name, phone, email, message } = req.body;

  // Basic validation
  if (!name || !phone || !message) {
    return res.status(400).json({ message: "Name, phone, and message are required." });
  }

  try {
    const existing = await AshForm.findOne({ phone });

    if (existing) {
      return res.status(400).json({
        message: "This phone number has already been used to submit the form."
      });
    }

    const newFormData = new AshForm({ name, phone, email, message });
    await newFormData.save();

    res.status(201).json({ message: "Submitted successfully" });
  } catch (error) {
    console.error("Form submission error:", error);
    res.status(500).json({
      message: 'Error submitting form',
      error
    });
  }
});

// Root endpoint
app.get("/", (req, res) => {
  res.send("Welcome to Zippack Solutions!");
});

app.listen(port, () => {
  console.log(`🚀 Server is running on port ${port}`);
});
