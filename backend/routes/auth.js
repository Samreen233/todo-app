const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { register, login, logout, getMe } = require("../controllers/auth");

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", auth, getMe);

module.exports = router;