// server.js
const app = require("./app");
const dotenv = require("dotenv");

// Load environment variables from .env file
dotenv.config();

// Use PORT from environment or default to 5001
const PORT = process.env.PORT || 5001;

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
