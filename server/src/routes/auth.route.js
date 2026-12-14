

import express from "express";

const router = express.Router();

router.get("/sigup", (req, res) => {
    res.send("Sigup endpoint");
});
router.get("/sigin", (req, res) => {
    res.send("sigin endpoint");
});
router.get("/logout", (req, res) => {
    res.send("logout endpoint");
});




export default router;