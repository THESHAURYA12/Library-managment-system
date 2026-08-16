const express = require("express");
const app = express();
const PORT = 8086;

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Home Page"
    });
});

app.listen(PORT, () => {
    console.log(`Server is up and running on http://localhost:${PORT}`);
});