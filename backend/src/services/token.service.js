const jwt = require("jsonwebtoken");

exports.generateToken = (user) => {
    return jwt.sign(
        {
            id: user.oid,
            email: user._json.preferred_username,
        },
        "secret",
        { expiresIn: "1h" }
    );
};