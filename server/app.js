require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 6002;
require("./db/conn");
const contactRouter = require("./Routes/contact.js");

app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://mirali-jivani-portfolio.netlify.app'
  ]
}));
app.use(express.json());

app.use('/contact', contactRouter);

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});