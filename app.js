const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());

const FILE = "./users.json";

// helper functions
function readUsers() {
  const data = fs.readFileSync(FILE, "utf-8");
  return JSON.parse(data);
}

function writeUsers(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

function generateId(users) {
  if (users.length === 0) return 1;
  return users[users.length - 1].id + 1;
}

//////////////////////////////////////////////////////////
// 1) ADD USER  (POST /user)
app.post("/user", (req, res) => {
  const users = readUsers();
  const { name, age, email } = req.body;

  const exists = users.find(u => u.email === email);
  if (exists) {
    return res.json({ message: "Email already exists." });
  }

  const newUser = {
    id: generateId(users),
    name,
    age,
    email
  };

  users.push(newUser);
  writeUsers(users);

  res.json({ message: "User added successfully." });
});

//////////////////////////////////////////////////////////
// 2) UPDATE USER (PATCH /user/:id)
app.patch("/user/:id", (req, res) => {
  const users = readUsers();
  const id = Number(req.params.id);

  const user = users.find(u => u.id === id);
  if (!user) {
    return res.json({ message: "User ID not found." });
  }

  const { name, age, email } = req.body;

  if (email) {
    const emailExists = users.find(u => u.email === email && u.id !== id);
    if (emailExists) {
      return res.json({ message: "Email already exists." });
    }
  }

  if (name) user.name = name;
  if (age) user.age = age;
  if (email) user.email = email;

  writeUsers(users);

  res.json({ message: "User updated successfully." });
});

//////////////////////////////////////////////////////////
// 3) DELETE USER (DELETE /user/:id)
app.delete("/user/:id", (req, res) => {
  let users = readUsers();
  const id = Number(req.params.id);

  const exists = users.find(u => u.id === id);
  if (!exists) {
    return res.json({ message: "User ID not found." });
  }

  users = users.filter(u => u.id !== id);
  writeUsers(users);

  res.json({ message: "User deleted successfully." });
});

//////////////////////////////////////////////////////////
// 4) GET ALL USERS (GET /user)
app.get("/user", (req, res) => {
  const users = readUsers();
  res.json(users);
});

//////////////////////////////////////////////////////////

app.listen(3000, () => {
  console.log("Server running on port 3000");
});