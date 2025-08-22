const express = require("express");
const { addUser } = require("../controllers/userController");

const router = express.Router();

router.post("/submit", addUser);

module.exports = router;
