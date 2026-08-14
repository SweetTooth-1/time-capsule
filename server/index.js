import express from "express";
import cors from "cors";
import entriesRoutes from "./routes/entries.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", entriesRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
