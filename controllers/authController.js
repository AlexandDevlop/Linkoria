const User = require("../models/User");
const bcrypt = require("bcryptjs");

module.exports = {
    showLogin: (req, res) => res.render("login"),

    showRegister: (req, res) => res.render("register"),

    registerUser: async (req, res) => {
        const { email, username, password } = req.body;

        const passwordHash = await bcrypt.hash(password, 10);

        await User.create({ email, username, passwordHash });

        res.redirect("/login");
    },

    loginUser: async (req, res) => {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.send("Usuario no encontrado");

        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) return res.send("Contraseña incorrecta");

        req.session.userId = user._id;
        res.redirect("/dashboard");
    },

    logoutUser: (req, res) => {
        req.session.destroy();
        res.redirect("/login");
    }
};