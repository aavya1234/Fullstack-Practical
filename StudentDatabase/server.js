const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb+srv://eraavya:Aavya1212@cluster0.k9raeqm.mongodb.net/FullStackPractical")
  .then(() => console.log("DB Connected"));

app.use("/api/students", require("./routes/students"));

// app.use(express.static("public"));
app.listen(5000, () => console.log("Server running"));