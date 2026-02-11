const express = require("express");
const router = express.Router();


router.get("/", (req, res) => {
    res.send("Hello this is users route");
});

router.get("/:id", (req, res) => {
    const { id } = req.params;
    res.send(`Get User ID is: ${id}`);
});

router.post("/:id", (req, res) => {
    const { id } = req.params;
    res.send(`Posted to User ID: ${id}`);
});

router.delete("/:id", (req, res) => {
    const { id } = req.params;
    res.send(`Deleted User ID: ${id}`);
});

module.exports = router;