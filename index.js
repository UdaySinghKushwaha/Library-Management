const express = require("express");
const app = express();

require("dotenv").config();

const connectDB = require("./config/database");

app.use(express.json());

connectDB();

const bookRoutes = require("./routes/bookRoutes");

app.use("/api/v1", bookRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
	console.log(`Server started at port ${PORT}`);
});