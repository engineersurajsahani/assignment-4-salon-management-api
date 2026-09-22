const express = require("express");
const logger = require("./middleware/logger");
const router = require("./routes/router");

const app = express();

app.use(express.json());
app.use(logger);

app.get("/", (request, response) => {
    response.status(200).json({ message: "Welcome to Salon APIs" });
});

app.use("/", router);

app.listen(4000, () => {
    console.log("Server is running on port 4000");
});
