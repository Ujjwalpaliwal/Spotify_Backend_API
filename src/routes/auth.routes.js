const express = require("express");
const router = express.Router();
const { register, loginUser, logoutUser, getProfile } = require("../controllers/auth.controller");
const {authUser} = require("../middleware/auth.middleware");


router.post("/register", register);
router.post("/login", loginUser);
router.post("/logout",logoutUser);
router.get("/profile", authUser,getProfile);

module.exports = router;