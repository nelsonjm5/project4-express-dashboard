const express = require("express");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 3000;
const APP_GREETING = process.env.GREETING || "Welcome to the Project 4 Dashboard";

// This lets Express read JSON from POST requests
app.use(express.json());

// Simple request logger middleware
app.use((req, res, next) => {
  const time = new Date().toISOString();
  console.log(`${time} - ${req.method} ${req.url}`);
  next();
});

// This lets Express serve your HTML, CSS, and JS files
app.use(express.static(path.join(__dirname)));

// In-memory item data
let items = [
  {
    id: 1,
    title: "Finish Project 4",
    body: "Connect the front-end dashboard to the Express backend."
  },
  {
    id: 2,
    title: "Deploy on Render",
    body: "Push the project to GitHub and let Render redeploy it."
  }
];

// Environment variable route
app.get("/api/message", (req, res) => {
  res.json({
    message: APP_GREETING
  });
});

// Required GET route
app.get("/api/items", (req, res) => {
  res.json(items);
});

// Required POST route
app.post("/api/items", (req, res) => {
  const { title, body } = req.body;

  if (!title || !body) {
    return res.status(400).json({
      error: "Both title and body are required."
    });
  }

  const newItem = {
    id: items.length ? Math.max(...items.map(item => item.id)) + 1 : 1,
    title,
    body
  };

  items.push(newItem);

  res.status(201).json({
    message: "Item created successfully.",
    item: newItem
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});