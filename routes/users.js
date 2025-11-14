const express = require("express");
const router = express.Router();
const { dashboard } = require("../controllers/userController");

const auth = (req, res, next) => {
    if (!req.session.userId) return res.redirect("/login");
    next();
};

router.get("/", auth, dashboard);

module.exports = router;