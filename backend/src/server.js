import express from "express"
import { ENV } from "./config/env.js";
import { connectDB } from "./config/db.js";

const app = express();

// connectDB()

app.get("/", (req,res) => {
    res.send("Hello From Server")
} )


const startServer = async () => {
  try {
    await connectDB();
         
    app.listen(ENV.PORT, () => {
      console.log("Server is Running on Port: ", ENV.PORT);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
