
import passport from "passport";
import express from "express";
import { googleSignInController } from "../controllers/authController.js";
import dotenv from "dotenv";

dotenv.config();

const authRouter = express.Router();
const googleSignIn = new googleSignInController();

const googleOAuthEnabled = Boolean(
    process.env.CLIENT_ID &&
    process.env.CLIENT_SECRET &&
    process.env.GOOGLE_CALLBACK_URL
);

if (googleOAuthEnabled) {
    authRouter.get(
        "/google",
        passport.authenticate("google", { scope: ["email", "profile"] })
    );

    authRouter.get(
        "/google/callback",
        passport.authenticate("google", {
            successRedirect: process.env.CLIENT_URL,
            failureRedirect: "/login/failed"
        })
    );
} else {
    authRouter.get("/google", (req, res) => {
        res.status(503).send("Google login is currently unavailable.");
    });

    authRouter.get("/google/callback", (req, res) => {
        res.status(503).send("Google login is currently unavailable.");
    });
}

authRouter.get("/login/success", googleSignIn.signInSuccess);
authRouter.get("/login/failed", googleSignIn.signInFailed);

export default authRouter;
