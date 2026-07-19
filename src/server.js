const express = require("express");
const { listUsers, createUser } = require("./users");

const app = express();
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.get("/users", (req, res) => {
  res.json(listUsers());
});

app.post("/users", (req, res) => {
  const user = createUser(req.body.name, req.body.email);
  res.status(201).json(user);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`listening on ${PORT}`));

module.exports = app;
