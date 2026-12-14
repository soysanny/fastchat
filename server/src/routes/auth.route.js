

import express from "express";

import { sigup } from "../controller/auth.controller.js";

const router = express.Router();

router.post("/sigup", sigup);

router.get("/sigin", (req, res) => {
    res.send("sigin endpoint");
});
router.get("/logout", (req, res) => {
    res.send("logout endpoint");
});




export default router;