const { generateToken } = require("../services/token.service");

exports.loginSuccess = (req, res) => {
    const token = generateToken(req.user);

    res.json({
        message: "Login successful",
        token,
        user: req.user,
    });
};

exports.logout = (req, res) => {
    req.logout(() => {
        res.send("Logged out");
    });
};

exports.approvalSuccess = (req, res) => {
    const token = generateToken({
        ...req.user,
        type: "approval", // 🔥 mark this
    });

    res.json({
        message: "Approval authentication successful",
        token,
    });
};

