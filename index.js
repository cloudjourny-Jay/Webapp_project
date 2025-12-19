const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("✅ App deployed successfully using Azure DevOps CI/CD on FREE F1!");
});

app.listen(PORT, () => {
  console.log(`App running on port ${PORT}`);
});
