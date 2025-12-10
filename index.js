const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5173;

// Middlewares
app.use(cors());
app.use(express.json());

// ---- MOCK USER (STATIC DATA) ----
const MOCK_USER = {
  email: "user@netflixclone.com",
  password: "123456",
  name: "Netflix User",
};

// Routes
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// LOGIN ROUTE
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  // Simple validation
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  // Check mock credentials
  if (email === MOCK_USER.email && password === MOCK_USER.password) {
    return res.json({
      success: true,
      message: "Login successful",
      user: {
        name: MOCK_USER.name,
        email: MOCK_USER.email,
      },
    });
  } else {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
