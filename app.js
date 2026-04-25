const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const dogRoutes = require("./routes/dogRoutes");
const connectDB = require("./db");

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors());

app.use(authRoutes);
app.use(dogRoutes);

connectDB().catch(() => {});
const server = app.listen(process.env.PORT || 3000);

module.exports = { app, server };