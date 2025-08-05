import express from "express";
import dotenv from "dotenv";
import documentsRouter from "./Routes/documents.js";
import authenticate from "./Routes/authenticate.js";
import cors from "cors";
import connectDB from "./connectDb.js";
const app = express();

app.use(express.json());
app.use(cors());
dotenv.config();
app.use("/documents", authenticate, documentsRouter);

connectDB();
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running on port ${process.env.PORT || 3000}`);
});

export default app;
