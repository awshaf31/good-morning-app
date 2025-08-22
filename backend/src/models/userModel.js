const pool = require("../config/db");

const createUser = async (name, phone, email) => {
  const result = await pool.query(
    "INSERT INTO users (name, phone, email) VALUES ($1, $2, $3) RETURNING *",
    [name, phone, email]
  );
  return result.rows[0];
};

module.exports = { createUser };
