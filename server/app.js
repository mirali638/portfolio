require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const port = 6002;
require("./db/conn");
const contactRouter = require("./Routes/contact.js");

app.use(cors());
app.use(express.json());

app.use('/contact', contactRouter);

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});