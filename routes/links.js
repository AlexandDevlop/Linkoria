const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/add", async (req, res) => {
    const { title, url, icon, userId } = req.body;

    await User.findByIdAndUpdate(userId, {
        $push: { links: { title, url, icon } }
    });

    res.json({ success: true });
});

module.exports = router;