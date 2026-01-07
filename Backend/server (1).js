const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect(
  "PASTE_YOUR_MONGODB_CONNECTION_STRING_HERE",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true
  }
)
.then(() => {
  console.log("MongoDB Connected");
})
.catch((err) => {
  console.log("MongoDB connection error:", err);
});

const Registration = require("./models/Registration");

app.post("/register", async (req, res) => {
  try {
    const { userId, eventId } = req.body;

    if (!userId || !eventId) {
      return res.status(400).send("Invalid data");
    }

    const existing = await Registration.findOne({ userId, eventId });

    if (existing) {
      res.send("already");
    } else {
      await Registration.create({ userId, eventId });
      res.send("success");
    }
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});