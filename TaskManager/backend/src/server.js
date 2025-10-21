const express = require("express");
const connectDb = require("../src/config/database");
const cors = require("cors");
const router = require("../src/routes/userRoute");
const taskRouter = require("../src/routes/taskroute");
const dotenv = require("dotenv")
dotenv.config()
const app = express();
app.use(express.json());
app.use(cors());
connectDb();
app.use("/api", router);
app.use("/api", taskRouter);
app.get("/", (req, res) => {
  res.send("Server is running!");
});

app.listen(8090, () => {
  console.log("Server running on port 8090");
});
