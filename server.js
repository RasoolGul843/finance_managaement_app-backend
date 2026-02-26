const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const colors = require("colors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

/////---------configure environment variables ---------//////
dotenv.config();

//////---------connect to database ---------//////
connectDB();

////---------create a rest object ------////
const app = express();

////------ middleware ---------//////
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

/////--------route --------//////////
app.get("/", (req, res) => {
    return res.status(200).send("Welcome to Finance Management API");
});

//////////---------URL --------////////
app.use("/api/v1/auth",require("./routes/authRoutes"));
app.use("/api/v1/user",require("./routes/userRoutes"))

////// create a port ------////////
const PORT = process.env.PORT || 8080;

//////////---------- listen ------////////   
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`.white.bgMagenta);
});