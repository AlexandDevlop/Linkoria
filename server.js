const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const path = require("path");

require("dotenv").config();

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB conectado"))
    .catch(err => console.log(err));

app.use("/", require("./routes/auth"));
app.use("/dashboard", require("./routes/users"));
app.use("/api/links", require("./routes/links"));

app.get("/u/:username", async (req, res) => {
    const User = require("./models/User");
    const user = await User.findOne({ username: req.params.username });

    if (!user) return res.send("Usuario no encontrado");

    res.render("linktree", { user });
});

app.listen(3000, () => {
    console.log("Servidor en puerto 3000");
});