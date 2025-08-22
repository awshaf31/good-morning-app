// controllers/userController.js
const { createUser } = require("../models/userModel");

/**
 * Add a new user to the database
 * POST /api/users
 */
const addUser = async (req, res) => {
  const { name, phone, email } = req.body;

  // Validate input
  if (!name || !phone || !email) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    // Call the model to insert user into DB
    const newUser = await createUser(name, phone, email);
    res.status(201).json({ message: "✅ Data saved!", data: newUser });
  } catch (error) {
    console.error("❌ Database error:", error);
    res.status(500).json({
      message: "Database error",
      code: error.code,
      detail: error.detail || error.message,
    });
  }
};

module.exports = { addUser };
