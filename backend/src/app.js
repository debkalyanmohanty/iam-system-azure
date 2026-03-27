const express = require("express");
const session = require("express-session");
const passport = require("./config/azure");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const { verifyToken } = require("./middleware/auth.middleware");

const app = express();

app.use(cors());
app.use(express.json());

app.use(
    session({
        secret: "keyboardcat",
        resave: false,
        saveUninitialized: true,
    })
);

app.use(passport.initialize());
app.use(passport.session());

app.use("/auth", authRoutes);
app.post(
    "/approve-task",
    verifyToken,
    (req, res) => {
        if (req.user.type !== "approval") {
            return res.status(403).send("Re-auth required");
        }

        res.send("Task Approved ✅");
    }
);

module.exports = app;