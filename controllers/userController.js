const User = require("../models/User");

module.exports = {
    dashboard: async (req, res) => {
        const user = await User.findById(req.session.userId);
        res.render("dashboard", { user });
    }
};