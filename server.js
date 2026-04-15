const express = require("express");
const app = express();

app.use(express.json());

// Sample data
let users = [
  { id: 1, name: "John" },
  { id: 2, name: "Jane" }
];

// GET all users
app.get("/users", (req, res) => {
  res.json(users);
});

// POST new user
app.post("/users", (req, res) => {
  const user = req.body;
  users.push(user);
  res.json({ message: "User added", users });
});

// PUT update user
app.put("/users/:id", (req, res) => {
  const id = req.params.id;
  const newName = req.body.name;

  users = users.map(u =>
    u.id == id ? { ...u, name: newName } : u
  );

  res.json({ message: "User updated", users });
});

// DELETE user
app.delete("/users/:id", (req, res) => {
  const id = req.params.id;

  users = users.filter(u => u.id != id);

  res.json({ message: "User deleted", users });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});