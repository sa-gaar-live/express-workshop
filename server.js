const express = require("express");
const app = express();

app.get("/contact", (req, res) => {
    res.send("Contact me at sagaar.live@gmail.com");
});

app.listen(4000, () => {
    console.log("Server is running on port 4000");
})