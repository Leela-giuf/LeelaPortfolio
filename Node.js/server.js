const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Portfolio Backend Running");
});

app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;
  console.log("New Message:", name, email, message);
  res.json({ message: "Message received successfully!" });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});