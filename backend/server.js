const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
mongoose
  .connect("mongodb://127.0.0.1:27017/mern-app")
  .then(() => console.log("DB connected to mern-app"))
  .catch((err) => console.log("DB error:", err));
const campusSchema = new mongoose.Schema({
  title: String,
  description: String,
});
const Campus = mongoose.model("Campus", campusSchema);
app.get("/campus", async (req, res) => {
  try {
    const data = await Campus.find().sort({ _id: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Fetch failed" });
  }
});
app.post("/campus", async (req, res) => {
  try {
    const { title, description } = req.body;
    const newCampus = new Campus({
      title,
      description,
    });
    await newCampus.save();
    res.json(newCampus);
  } catch (err) {
    res.status(500).json({ error: "Save failed" });
  }
});
app.listen(5000, () => {
  console.log("Server is listening on port 5000");
});