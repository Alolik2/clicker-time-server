const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.disable("x-powered-by");

app.get("/", (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.status(200).json({
        status: "ok",
        message: "Clicker time server is running"
    });
});

app.get("/api/time", (req, res) => {
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    res.setHeader("Pragma", "no-cache");
    res.setHeader("Expires", "0");

    res.status(200).json({
        unixTimeMs: Date.now()
    });
});

app.listen(port, () => {
    console.log(`Time server running on port ${port}`);
});