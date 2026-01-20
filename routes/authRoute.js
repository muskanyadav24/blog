const express = require("express");
const router = express.Router();

const {index, register, registerUser, login, loginUser} = require("../controllers/authController");

router.get("/", index);
router.get("/register", register);
router.post("/register", registerUser);
router.get("/login", login);
router.post("/login", loginUser);

module.exports = router;