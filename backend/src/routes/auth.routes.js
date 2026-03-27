const express = require("express");
const passport = require("../config/azure");
const router = express.Router();
const authController = require("../controllers/auth.controller");

router.get(
    "/login",
    passport.authenticate("azure-login")
);

router.get(
    "/redirect",
    passport.authenticate("azure-login", {
        failureRedirect: "/",
    }),
    authController.loginSuccess
);

router.get("/logout", authController.logout);

router.get(
    "/approval",
    passport.authenticate("azure-approval")
);


router.get(
    "/approval/redirect",
    passport.authenticate("azure-approval", {
        failureRedirect: "/",
    }),
    authController.approvalSuccess
);



module.exports = router;