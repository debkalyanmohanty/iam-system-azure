const passport = require("passport");
const { OIDCStrategy } = require("passport-azure-ad");

// 🔹 Strategy 1: LOGIN (MFA)
passport.use(
    "azure-login",
    new OIDCStrategy(
        {
            identityMetadata: `https://login.microsoftonline.com/${process.env.AZURE_TENANT_ID}/v2.0/.well-known/openid-configuration`,
            clientID: process.env.AZURE_CLIENT_ID,
            clientSecret: process.env.AZURE_CLIENT_SECRET,
            responseType: "code",
            responseMode: "query",
            redirectUrl: process.env.AZURE_CALLBACK_URL,
            allowHttpForRedirectUrl: true,
            scope: ["profile", "email", "openid"],
        },
        (iss, sub, profile, accessToken, refreshToken, done) => {
            return done(null, profile);
        }
    )
);

// 🔹 Strategy 2: APPROVAL (NO MFA)
passport.use(
    "azure-approval",
    new OIDCStrategy(
        {
            identityMetadata: `https://login.microsoftonline.com/${process.env.AZURE_TENANT_ID}/v2.0/.well-known/openid-configuration`,
            clientID: process.env.AZURE_CLIENT_ID_APPROVAL,
            clientSecret: process.env.AZURE_CLIENT_SECRET_APPROVAL,
            responseType: "code",
            responseMode: "query",
            redirectUrl: process.env.AZURE_CALLBACK_URL_APPROVAL,
            allowHttpForRedirectUrl: true,
            scope: ["profile", "email", "openid"],

            // 🔥 CRITICAL
            extraQueryParameters: {
                prompt: "login",   // forces re-auth
            },
        },
        (iss, sub, profile, accessToken, refreshToken, done) => {
            return done(null, profile);
        }
    )
);

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

module.exports = passport;